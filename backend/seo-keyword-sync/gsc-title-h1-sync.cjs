#!/usr/bin/env node

const fs = require("node:fs");
const path = require("node:path");

const REPO_ROOT = path.resolve(__dirname, "..", "..");
const SEO_FILE_PATH = path.join(REPO_ROOT, "frontend", "src", "lib", "seo.ts");
const REPORTS_DIR = path.join(REPO_ROOT, "seo", "reports");

function parseArgs(argv) {
  const args = { csv: "", top: 30 };

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--csv") {
      args.csv = argv[i + 1] ?? "";
      i += 1;
      continue;
    }
    if (token === "--top") {
      const parsed = Number(argv[i + 1]);
      if (Number.isInteger(parsed) && parsed > 0) {
        args.top = parsed;
      }
      i += 1;
      continue;
    }
  }

  return args;
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
      continue;
    }

    if (ch === ",") {
      row.push(cell);
      cell = "";
      continue;
    }

    if (ch === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      continue;
    }

    if (ch === "\r") {
      continue;
    }

    cell += ch;
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  return rows.filter((r) => r.some((value) => String(value).trim() !== ""));
}

function normalizeHeader(value) {
  return String(value).trim().toLowerCase();
}

function normalizeSpaces(value) {
  return String(value).replace(/\s+/g, " ").trim();
}

function parseNumber(value) {
  const normalized = String(value).replace(/,/g, "").trim();
  if (!normalized) return 0;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

function normalizePath(rawValue) {
  let value = normalizeSpaces(rawValue);
  if (!value) return "";

  try {
    if (/^https?:\/\//i.test(value)) {
      value = new URL(value).pathname;
    }
  } catch {
    return "";
  }

  value = value.split("?")[0].split("#")[0].trim();
  if (!value) return "";

  if (!value.startsWith("/")) {
    value = `/${value}`;
  }

  if (value.length > 1 && value.endsWith("/")) {
    value = value.slice(0, -1);
  }

  return value;
}

function titleCaseQuery(value) {
  const ACRONYMS = new Set(["jpg", "jpeg", "png", "webp", "avif", "heic", "heif", "pdf", "kb", "mb", "dpi", "uidai"]);

  return normalizeSpaces(value)
    .split(" ")
    .map((token) => {
      const lowered = token.toLowerCase();
      if (ACRONYMS.has(lowered)) {
        return lowered.toUpperCase();
      }
      return lowered.charAt(0).toUpperCase() + lowered.slice(1);
    })
    .join(" ");
}

function titleToH1(title) {
  return normalizeSpaces(String(title).split("—")[0].split("|")[0] ?? "");
}

function matchTokensInText(query, text) {
  const normalizedQuery = normalizeSpaces(query).toLowerCase();
  const normalizedText = normalizeSpaces(text).toLowerCase();
  const tokens = normalizedQuery
    .split(" ")
    .map((token) => token.trim())
    .filter((token) => token.length >= 3);

  if (tokens.length === 0) return true;
  return tokens.every((token) => normalizedText.includes(token));
}

function findHeaderIndex(headers, aliases) {
  for (const alias of aliases) {
    const idx = headers.indexOf(alias);
    if (idx !== -1) return idx;
  }
  return -1;
}

function parseToolCatalog(seoText) {
  const tools = [];
  const toolRegex = /\{\s*slug:\s*"([^"]+)"[\s\S]*?path:\s*"([^"]+)"[\s\S]*?title:\s*"([^"]+)"/g;
  let match;

  while ((match = toolRegex.exec(seoText)) !== null) {
    tools.push({
      slug: match[1],
      path: normalizePath(match[2]),
      title: normalizeSpaces(match[3]),
    });
  }

  const seen = new Set();
  return tools.filter((item) => {
    if (!item.slug || !item.path || seen.has(item.slug)) {
      return false;
    }
    seen.add(item.slug);
    return true;
  });
}

function parseTitleOverrides(seoText) {
  const map = new Map();
  const blockMatch = seoText.match(/const TOOL_METADATA_OVERRIDES:[\s\S]*?=\s*\{([\s\S]*?)\n\};/);
  if (!blockMatch) {
    return map;
  }

  const block = blockMatch[1];
  const overrideRegex = /"([^"]+)":\s*\{\s*title:\s*"([^"]+)"/g;
  let match;

  while ((match = overrideRegex.exec(block)) !== null) {
    map.set(match[1], normalizeSpaces(match[2]));
  }

  return map;
}

function ensureDirectory(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function buildSuggestedTitle(query, currentTitle) {
  const cleanedQuery = titleCaseQuery(query);
  const suffixPart = currentTitle.includes("—") ? ` — ${normalizeSpaces(currentTitle.split("—").slice(1).join("—"))}` : " — Free Online";
  let next = `${cleanedQuery}${suffixPart}`;

  if (next.length > 65) {
    next = `${next.slice(0, 62).trimEnd()}...`;
  }

  return next;
}

function toIsoDateOnly(date) {
  return date.toISOString().slice(0, 10);
}

function main() {
  const args = parseArgs(process.argv.slice(2));

  if (!args.csv) {
    console.error("Usage: node backend/seo-keyword-sync/gsc-title-h1-sync.cjs --csv <path-to-page-query-export.csv> [--top 30]");
    console.error("The CSV must include both page and query columns (Page + Query dimensions).");
    process.exit(1);
  }

  const csvPath = path.resolve(process.cwd(), args.csv);
  if (!fs.existsSync(csvPath)) {
    console.error(`CSV file not found: ${csvPath}`);
    process.exit(1);
  }

  if (!fs.existsSync(SEO_FILE_PATH)) {
    console.error(`SEO source file missing: ${SEO_FILE_PATH}`);
    process.exit(1);
  }

  const csvText = fs.readFileSync(csvPath, "utf8").replace(/^\uFEFF/, "");
  const rows = parseCsv(csvText);
  if (rows.length < 2) {
    console.error("CSV has no data rows.");
    process.exit(1);
  }

  const headers = rows[0].map(normalizeHeader);
  const pageIndex = findHeaderIndex(headers, ["page", "pages", "landing page", "top pages", "url"]);
  const queryIndex = findHeaderIndex(headers, ["query", "queries", "top queries", "search query"]);
  const impressionsIndex = findHeaderIndex(headers, ["impressions"]);
  const clicksIndex = findHeaderIndex(headers, ["clicks"]);

  if (pageIndex === -1 || queryIndex === -1) {
    console.error("CSV must include page and query columns. Export GSC data with dimensions: Page + Query.");
    process.exit(1);
  }

  const aggregated = new Map();

  for (let i = 1; i < rows.length; i += 1) {
    const row = rows[i];
    const page = normalizePath(row[pageIndex] ?? "");
    const query = normalizeSpaces(row[queryIndex] ?? "");
    if (!page || !query) {
      continue;
    }

    const impressions = impressionsIndex === -1 ? 0 : parseNumber(row[impressionsIndex] ?? "0");
    const clicks = clicksIndex === -1 ? 0 : parseNumber(row[clicksIndex] ?? "0");

    if (!aggregated.has(page)) {
      aggregated.set(page, new Map());
    }

    const queryMap = aggregated.get(page);
    const current = queryMap.get(query) ?? { impressions: 0, clicks: 0 };
    current.impressions += impressions;
    current.clicks += clicks;
    queryMap.set(query, current);
  }

  const seoText = fs.readFileSync(SEO_FILE_PATH, "utf8");
  const tools = parseToolCatalog(seoText);
  const titleOverrides = parseTitleOverrides(seoText);

  const routeByPath = new Map();
  for (const tool of tools) {
    const metadataTitle = titleOverrides.get(tool.slug) ?? tool.title;
    routeByPath.set(tool.path, {
      slug: tool.slug,
      path: tool.path,
      metadataTitle,
      h1: titleToH1(metadataTitle),
    });
  }

  const recommendations = [];
  const unmatchedPages = [];

  for (const [page, queryMap] of aggregated.entries()) {
    const route = routeByPath.get(page);
    const topQuery = [...queryMap.entries()]
      .sort((a, b) => {
        if (b[1].impressions !== a[1].impressions) return b[1].impressions - a[1].impressions;
        return b[1].clicks - a[1].clicks;
      })[0];

    if (!topQuery) {
      continue;
    }

    const [query, stats] = topQuery;

    if (!route) {
      unmatchedPages.push({ page, query, impressions: stats.impressions, clicks: stats.clicks });
      continue;
    }

    const alignedToTitle = matchTokensInText(query, route.metadataTitle);
    const alignedToH1 = matchTokensInText(query, route.h1);
    const aligned = alignedToTitle && alignedToH1;

    recommendations.push({
      slug: route.slug,
      path: route.path,
      topQuery: query,
      impressions: stats.impressions,
      clicks: stats.clicks,
      currentTitle: route.metadataTitle,
      currentH1: route.h1,
      aligned,
      suggestedTitle: aligned ? route.metadataTitle : buildSuggestedTitle(query, route.metadataTitle),
      suggestedH1: aligned ? route.h1 : titleToH1(buildSuggestedTitle(query, route.metadataTitle)),
    });
  }

  recommendations.sort((a, b) => {
    if (b.impressions !== a.impressions) return b.impressions - a.impressions;
    return b.clicks - a.clicks;
  });

  const topRows = recommendations.slice(0, args.top);
  const alignedCount = topRows.filter((row) => row.aligned).length;
  const notAlignedCount = topRows.length - alignedCount;

  ensureDirectory(REPORTS_DIR);

  const stamp = toIsoDateOnly(new Date());
  const jsonPath = path.join(REPORTS_DIR, `gsc-title-h1-alignment-${stamp}.json`);
  const mdPath = path.join(REPORTS_DIR, `gsc-title-h1-alignment-${stamp}.md`);

  const payload = {
    generatedAt: new Date().toISOString(),
    sourceCsv: path.relative(REPO_ROOT, csvPath).replace(/\\/g, "/"),
    topLimit: args.top,
    matchedRoutes: topRows.length,
    alignedCount,
    notAlignedCount,
    unmatchedPages,
    recommendations: topRows,
  };

  const markdownLines = [
    "# GSC Title/H1 Alignment Report",
    "",
    `- Generated: ${payload.generatedAt}`,
    `- Source CSV: ${payload.sourceCsv}`,
    `- Reviewed routes: ${topRows.length}`,
    `- Aligned routes: ${alignedCount}`,
    `- Needs update: ${notAlignedCount}`,
    "",
    "## Priority Updates",
    "",
    "| Path | Top Query | Impressions | Clicks | Aligned | Current Title | Suggested Title |",
    "| --- | --- | ---: | ---: | --- | --- | --- |",
    ...topRows.map((row) => {
      const alignedLabel = row.aligned ? "Yes" : "No";
      const safeCurrent = row.currentTitle.replace(/\|/g, "\\|");
      const safeSuggested = row.suggestedTitle.replace(/\|/g, "\\|");
      const safeQuery = row.topQuery.replace(/\|/g, "\\|");
      return `| ${row.path} | ${safeQuery} | ${row.impressions} | ${row.clicks} | ${alignedLabel} | ${safeCurrent} | ${safeSuggested} |`;
    }),
    "",
    "## Unmatched Pages (present in CSV but not found in tool catalog)",
    "",
    ...(unmatchedPages.length === 0
      ? ["- None"]
      : unmatchedPages.map((row) => `- ${row.page} (query: ${row.query}, impressions: ${row.impressions})`)),
    "",
    "## Next Step",
    "",
    "- Apply the high-impression \"Needs update\" suggestions in `frontend/src/lib/seo.ts` title fields.",
  ];

  fs.writeFileSync(jsonPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  fs.writeFileSync(mdPath, `${markdownLines.join("\n")}\n`, "utf8");

  console.log(`Report generated: ${path.relative(REPO_ROOT, mdPath).replace(/\\/g, "/")}`);
  console.log(`Data file generated: ${path.relative(REPO_ROOT, jsonPath).replace(/\\/g, "/")}`);
  console.log(`Aligned ${alignedCount}/${topRows.length} reviewed routes.`);
  if (notAlignedCount > 0) {
    console.log("Run this weekly after exporting fresh Page+Query data from Search Console.");
  }
}

main();
