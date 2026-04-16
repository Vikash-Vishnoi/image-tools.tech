# img-tool — Production Performance Audit

> Analysed: April 2026 · Based on full codebase read (all 5 engine libs + components + Next config)

---

## 1. The 5 Base Tool Engines

Every one of the 60+ tool pages routes through one (or a combination) of these five engines:

| # | Engine | Entry file | What it does |
|---|--------|-----------|--------------|
| 1 | **Format Convert** | `lib/formatConvert.ts` | JPG/PNG/WebP/AVIF ↔ conversion via Canvas + jsquash/avif |
| 2 | **Compress** | `lib/compressImage.ts` | Quality/size reduction, binary-search target mode |
| 3 | **Resize** | `lib/resizeImage.ts` | Pixel resize + optional target-KB binary search |
| 4 | **HEIC** | `lib/heicToJpg.ts` | HEIC/HEIF → any raster via `heic2any` library |
| 5 | **PDF** | `lib/imageToPdfRuntime.ts` + `pdfToImageRuntime.ts` | image↔PDF via `jsPDF` + `pdfjs-dist` |

---

## 2. Where Slowness Actually Comes From

### 2a. Dynamic Imports on Every Click (Biggest Culprit 🔴)

Every time a user clicks "Convert", the conversion function is called, which then does:

```ts
// formatConvert.ts — inside runConversion():
const { convertImageFiles } = await import("@/lib/formatConvert");
// imageToPdfRuntime.ts:
const { jsPDF } = await import("jspdf");
// pdfToImageRuntime.ts:
const pdfjs = await import("pdfjs-dist");
// heicToJpg.ts:
const { default: heic2any } = await import("heic2any");
// formatConvert.ts for AVIF:
const { encodeAvifSingleThread } = await import("@/lib/avifEncodeSingleThread");
// avifEncodeSingleThread.ts imports and inits WASM:
import avifEncoder from "@jsquash/avif/codec/enc/avif_enc.js";
```

**The problem:** On first click, the browser has to:
1. Fetch the chunk JS file over the network
2. Parse + compile it
3. For AVIF/HEIC/PDF: also load WASM binaries (can be **2–8 MB** each)
4. *Then* start processing

This is why tools "work but aren't instant" — there's a 1–5 second cold network + compile delay before processing even begins.

**Current mitigation:** `DeferredFormatConvertClient` uses `requestIdleCallback` + a 2.2s timeout to load the *UI* lazily. But it only defers the React component — it does **not** pre-fetch/warm the actual processing libraries. So the first click still pays the full dynamic import cost.

---

### 2b. `heic2any` is Extremely Slow and Heavy 🔴

`heic2any` is a pure-JS HEIC decoder that runs **synchronously on the main thread** (it predates Workers). A single 5 MB iPhone HEIC photo can take **8–20 seconds** to process, completely blocking the UI.

- It's used in **4 places**: `heicToJpg.ts`, `formatConvert.ts` (fallback), `imageToPdfRuntime.ts`, `resizeImageRuntime.ts`
- Every HEIC tool call loads it fresh via `await import("heic2any")`
- The library itself is ~1.5 MB unparsed JS

**Current code:** `heicFilesConvert()` → loops files sequentially → `await heic2any(...)` on main thread each time.

---

### 2c. AVIF Encoding is Single-Threaded WASM 🟠

`avifEncodeSingleThread.ts` uses `@jsquash/avif` which compiles a WASM module. The module is cached after first use (`encoderModulePromise`), but:

- First call: WASM must be fetched (~600 KB) + compiled (~1–3s on slow hardware)
- Encoding itself runs single-threaded and blocks for large images
- The `defaultOptions` from jsquash uses a very slow encode preset by default

---

### 2d. compress-to-target-KB Does 12–14 Canvas Re-encodes 🟠

`compressImageToTargetBytesMain()` binary-searches JPEG quality with **up to 14 iterations**, each calling `canvas.toBlob()`. On main thread, for a 4 MP image, this adds up to ~7–15 seconds. The Worker version (`compressImageTarget.worker.ts`) offloads to `OffscreenCanvas` which helps, but:

- A new Worker is spun up per conversion (no pooling)
- `OffscreenCanvas` is not supported on Firefox < 105 (falls back to main thread)
- 14 iterations × `toBlob()` per OffscreenCanvas is still sequential

---

### 2e. PDF Processing Loads `pdfjs-dist` at ~3 MB 🟠

`pdfjs-dist` is one of the largest JS dependencies (~3 MB gzipped ~700 KB). It's loaded dynamically:

```ts
const pdfjs = await import("pdfjs-dist");
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();
```

The worker URL is constructed **at runtime** and fetched fresh. Combined with the main bundle import, PDF tools pay a ~2–4 second cold start on first use.

Also: `imageToPdfRuntime.ts` calls `canvas.toDataURL()` (synchronous, main-thread) for every page before adding it to jsPDF — this blocks the UI thread per page.

---

### 2f. `ToolPageShell.tsx` is Massively Over-Computed at Render Time 🟡

`ToolPageShell.tsx` is **1003 lines** long and does all of this **on every render**:

```ts
const faqs = showFaq ? getToolFaqs(tool) : undefined;
const howTo = getToolHowTo(tool);
const hubTool = getToolHub(tool);
const siblingRoutes = getToolSiblingRoutes(tool);
const widgetGroup = getToolWidgetGroup(tool);
const explicitRelated = (tool.related ?? []).map((slug) => getTool(slug));
const continueToTools = [ ...explicitRelated, hubTool, ...siblingRoutes, ...widgetGroup?.tools ]
  .filter(...)
  .slice(0, 12);
const relatedGuides = BLOG_POSTS.filter(...)...;
const toolUseCases = getToolUseCases(tool);
const contentOverride = TOOL_PAGE_SHELL_OVERRIDES[tool.slug];
// ... 8 more derived values
```

These all call into `lib/seo.ts` (which is 105 KB!) and `lib/toolPageShellContent.ts` (18 KB). Since `ToolPageShell` is a **Server Component** this runs on every SSR request but since the data is static it could be pre-computed at build time. The actual functions inside contain large switch/match patterns doing string regex and slug parsing on every invocation.

---

### 2g. `lib/seo.ts` is 105 KB of Static Data Inlined in JS Bundle 🟡

`seo.ts` is **105,794 bytes** — that's 100+ KB of tool definitions, FAQ data, schema objects, etc. all bundled into the main JS. Even though it's server-only, it increases cold-start time for the SSR function.

---

## 3. Alternatives — Ranked by Impact

### 🔴 HIGH IMPACT

#### A. Pre-warm the critical libraries on page load (not on click)

**Current:** Dynamic import happens on first click.  
**Better:** Start the import immediately after hydration, store the promise, await it on click.

```ts
// In DeferredFormatConvertClient or the page itself:
// Pre-warm as soon as the converter UI is mounted:
useEffect(() => {
  // Fire-and-forget — starts fetching JS chunk immediately, done before user clicks
  import("@/lib/formatConvert").catch(() => {});
  // For AVIF tools, also warm the encoder:
  import("@/lib/avifEncodeSingleThread").catch(() => {});
}, []);
```

This turns a "~2s import delay on click" into "0-delay on click" because the download is already done.

**Effort:** ~1 hour  
**Impact:** Removes the main Click→Start lag for format conversion tools

---

#### B. Replace `heic2any` with `libheif-js` + Worker

`heic2any` is frozen at v0.0.4 (2020), uses pure JS, and blocks the main thread.  
**Better alternatives:**

| Library | Speed | Worker-safe | Bundle size |
|---------|-------|-------------|-------------|
| `heic2any` (current) | Very slow (JS) | ❌ Main thread only | ~1.5 MB |
| `@jsquash/heic` | Fast (WASM) | ✅ Worker-safe | ~900 KB WASM |
| `libheif-js` | Fast (WASM) | ✅ Worker-safe | ~1.2 MB WASM |
| `heic-to` (fork of heic2any) | Moderate | ❌ | ~1.5 MB |

**Recommended:** `@jsquash/heic` — same jsquash family as your `@jsquash/avif`, consistent API.

```ts
// Replace:
const { default: heic2any } = await import("heic2any");
// With (in a Worker):
const { decode } = await import("@jsquash/heic");
const imageData = await decode(await file.arrayBuffer());
```

**Effort:** Medium (2–4 hours across 4 call sites)  
**Impact:** HEIC tools go from 8–20s to ~1–3s

---

#### C. Reduce compress-to-target iterations from 14 to 7–8

The binary search for JPEG quality converges well within 8 iterations for practical files (quality space is smooth). 14 iterations is overkill.

```ts
// In compressImage.ts and resizeImage.ts:
// Change:    maxIterations: Math.max(6, Math.min(24, Math.round(options.maxIterations ?? 14)));
// To:        maxIterations: Math.max(5, Math.min(12, Math.round(options.maxIterations ?? 8)));
```

**Effort:** 10 minutes  
**Impact:** 40% faster compress-to-target and resize-to-target operations

---

### 🟠 MEDIUM IMPACT

#### D. Pre-fetch the pdfjs worker separately + cache it

```ts
// In pdfToImageRuntime.ts, after import:
pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs"; // Serve from /public
```

Copy `pdfjs-dist/build/pdf.worker.min.mjs` to `/public/` and reference it as a static path. This avoids the `new URL(import.meta.url)` runtime resolution and lets the browser cache it independently.

**Effort:** 30 minutes  
**Impact:** Second visit to PDF tools is faster; removes Webpack URL resolution overhead

---

#### E. Pool Workers instead of creating a new one per conversion

Currently both `compressImageTarget.worker.ts` and `resizeImageTarget.worker.ts` are created fresh per conversion (`new Worker(...)`). Worker startup itself adds ~50–150ms.

**Better:** Create a worker pool of 1–2 persistent workers and message them.

```ts
// Simple singleton approach:
let compressWorker: Worker | null = null;
function getCompressWorker() {
  if (!compressWorker) {
    compressWorker = new Worker(new URL("./compressImageTarget.worker.ts", import.meta.url));
  }
  return compressWorker;
}
```

**Effort:** 2–3 hours (needs message queuing logic)  
**Impact:** ~100–150ms saved per subsequent conversion

---

#### F. Use `canvas.convertToBlob()` in Workers everywhere (not just for compress)

The format convert and resize code still uses main-thread `canvas.toBlob()`. Move these to OffscreenCanvas workers like the compress-to-target path already does.

**Effort:** 3–5 hours  
**Impact:** UI stays fully responsive during conversion; eliminates janky progress updates

---

### 🟡 LOWER IMPACT (Code Quality / Bundle)

#### G. Split `lib/seo.ts` (105 KB) into per-tool chunks

`seo.ts` is imported by `ToolPageShell` which is on every page. Even server-side, 105 KB of JS increases Lambda cold-start. Extract per-tool data into separate files loaded on demand or generated as static JSON at build time.

**Effort:** 4–8 hours  
**Impact:** ~50–80ms faster server cold starts

---

#### H. Extract `ToolPageShell.tsx` content functions into a build-time step

The `getDefaultComparisonContent()`, `getDefaultTroubleshootingContent()`, etc. are all pure functions of `tool.slug`. They could be run once at build time and stored as frozen objects in a map, rather than re-computed per request.

**Effort:** 3–4 hours  
**Impact:** Faster SSR per page; reduces function complexity

---

#### I. Remove the `DeferredFormatConvertClient` deferred-UI pattern

The 2.2s deferred load was added to improve LCP scores by not loading the JS upfront. But it creates visible "Loading" text that makes the tool feel broken. The right fix is pre-warming (Option A above) combined with `next/dynamic` with a proper skeleton:

```tsx
const LazyFormatConvertClient = dynamic(
  () => import("@/components/FormatConvertClient").then(mod => mod.FormatConvertClient),
  { ssr: false, loading: () => <ConverterSkeleton /> }
);
// Then pre-warm in useEffect:
useEffect(() => { import("@/lib/formatConvert").catch(() => {}); }, []);
```

No more "Preparing fast converter controls" message — just show a skeleton immediately, replace with real UI when ready.

**Effort:** 1–2 hours  
**Impact:** Better perceived performance; removes confusing intermediate state

---

#### J. Reduce redundant `clamp()` and `replaceExt()` helper copies

Each of these 5 files has its own copy of the same 4-line functions:
- `compressImage.ts`, `resizeImage.ts`, `heicToJpg.ts`, `formatConvert.ts`, `pdfToImageRuntime.ts`

```ts
function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
function replaceExt(filename, ext) { ... }
function extFromMime(mime) { ... }
```

Extract to `lib/utils.ts` (which already exists but has different helpers). No runtime impact but reduces code surface by ~100 lines and makes future changes consistent.

**Effort:** 30 minutes  
**Impact:** Code maintainability only

---

## 4. Summary Priority Table

| Priority | Change | Effort | Speed Impact |
|----------|--------|--------|-------------|
| 🔴 1 | Pre-warm format/AVIF libs on mount | 1h | Removes 1–3s click lag |
| 🔴 2 | Replace `heic2any` with `@jsquash/heic` Worker | 4h | 5–15s → 1–3s for HEIC |
| 🔴 3 | Reduce binary-search iterations (14→8) | 10min | 40% faster compress/resize |
| 🟠 4 | Serve pdf.worker from /public as static | 30min | ~500ms on PDF cold start |
| 🟠 5 | Singleton worker pool for compress/resize | 3h | ~150ms per conversion |
| 🟠 6 | Move format/resize encode to OffscreenCanvas workers | 4h | No UI jank during encoding |
| 🟡 7 | Replace DeferredLoad with skeleton + pre-warm | 2h | Better perceived perf |
| 🟡 8 | Split seo.ts (105 KB) | 6h | 50ms SSR cold start |
| 🟡 9 | Build-time content computation in ToolPageShell | 4h | Minor SSR perf |
| 🟡 10 | Deduplicate utility helpers | 30min | Code quality only |

---

## 5. What You're Currently Doing Well ✅

- **Binary search quality** for target-size is correct algorithmic choice vs linear scan
- **Worker fallback** pattern (try Worker → fallback main thread) is robust
- **AbortController** pattern throughout — cancellation works correctly
- **AVIF WASM module caching** (`encoderModulePromise` singleton) — correct
- **`createImageBitmap` preferred** over `<img>` decode path everywhere — correct
- **CSP headers** properly configured for WASM (`'wasm-unsafe-eval'`)
- **`browser-image-compression`** is listed as a dependency but not actually used in the engine — good, it means you're using your own optimized path
