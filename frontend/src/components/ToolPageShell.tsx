import type { ReactNode } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  FileImage,
  FileText,
  RefreshCw,
  Ruler,
  Shrink,
  Smartphone,
} from "lucide-react";
import { ContinueToolsPrefetch } from "@/components/ContinueToolsPrefetch";
import { ToolFaqSection } from "@/components/ToolFaqSection";
import { ToolSchema } from "@/components/ToolSchema";
import { BLOG_POSTS } from "@/lib/blog";
import { TOOL_GUIDES } from "@/lib/seo/toolGuides";
import {
  getTool,
  getToolFaqs,
  getToolHowTo,
  getToolHub,
  getToolSiblingRoutes,
  getToolWidgetGroup,
  type ToolDefinition,
} from "@/lib/seo";
import {
  TOOL_PAGE_SHELL_OVERRIDES,
  type ToolPageLongFormSection,
} from "@/lib/toolPageShellContent";

export type ToolPageShellProps = {
  tool: ToolDefinition;
  children: ReactNode;
  showFaq?: boolean;
  footerPaddingClassName?: string;
};

function shouldShowFormatComparison(slug: string): boolean {
  if (slug === "image-converter") {
    return true;
  }

  if (slug.startsWith("pdf-to-") || slug.endsWith("-to-pdf")) {
    return false;
  }

  return /-to-(jpg|png|webp|avif)$/.test(slug);
}

const FORMAT_LABELS: Record<string, string> = {
  avif: "AVIF",
  heic: "HEIC/HEIF",
  image: "image",
  jpg: "JPG",
  pdf: "PDF",
  png: "PNG",
  webp: "WebP",
};

function getFormatLabel(token: string): string {
  return FORMAT_LABELS[token] ?? token.toUpperCase();
}

function getPrimaryRouteTitle(tool: ToolDefinition): string {
  return tool.title.replace(/\s+(?:—|-|\|)\s+.*$/, "").trim();
}

function getDeterministicIndex(slug: string, max: number): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash += slug.charCodeAt(i);
  }
  return hash % max;
}

function getFormatInsight(tool: ToolDefinition): string | null {
  const slug = tool.slug;
  if (slug.includes("avif")) {
    return "AVIF is based on the AV1 video codec and can often compress photos 20–30% smaller than WebP while retaining identical visual quality. It's the most modern web image format, but some legacy apps may still reject it.";
  }
  if (slug.includes("webp")) {
    return "WebP was developed by Google as a replacement for both JPG and PNG. It supports both lossy compression (for photos) and lossless compression with transparency (for graphics), making it highly versatile for websites.";
  }
  if (slug.includes("heic") || slug.includes("heif")) {
    return "HEIC is Apple's standard high-efficiency image format. It stores incredible detail at half the file size of a JPG, but since it's deeply tied to iOS, it often fails on Windows, Android, or standard web portals without conversion.";
  }
  if (slug.includes("-pdf")) {
    return "Unlike standard image formats, a PDF is a document container. This means it can hold multiple images in sequence and preserve their exact print layout (like A4 or Letter size), which is why government portals heavily prefer it.";
  }
  if (slug.includes("png")) {
    return "PNG uses lossless compression. It preserves every exact pixel, making it perfect for screenshots, text overlays, and transparent logos, but it will almost always create larger file sizes than JPG or WebP for standard photographs.";
  }
  if (slug.includes("jpg")) {
    return "JPG remains the most universally accepted image format on the web. It uses lossy compression to discard visual information the human eye barely notices, keeping file sizes small, but it cannot support transparent backgrounds.";
  }
  return null;
}

function getToolUseCases(tool: ToolDefinition): string[] {
  const slug = tool.slug;

  if (slug === "image-converter") {
    return [
      "Normalize mixed image extensions before client delivery or upload.",
      "Convert one file set into a single required output format for faster reviews.",
      "Create compatible versions for apps and portals that reject modern formats.",
    ];
  }

  if (slug === "image-to-pdf") {
    return [
      "Bundle mixed screenshots and photos into one ordered PDF for single-slot submissions.",
      "Create a portal-ready PDF from mobile captures without losing page sequence.",
      "Prepare one clean, printable document instead of attaching scattered image files.",
    ];
  }

  if (slug.endsWith("-to-pdf")) {
    const sourceLabel = getFormatLabel(slug.replace("-to-pdf", ""));

    return [
      `Merge ${sourceLabel} files into one submission-ready PDF while preserving page order.`,
      `Compile ${sourceLabel} captures into a single PDF for destinations that only accept document uploads.`,
      `Create a readable PDF backup from ${sourceLabel} sources before final review and sharing.`,
    ];
  }

  if (slug === "pdf-to-image") {
    return [
      "Extract selected PDF pages as image files for upload fields that reject document formats.",
      "Prepare page previews from long PDFs before sharing in chat, mail, or review threads.",
      "Convert document pages into image outputs when portals accept only JPG, PNG, WebP, or AVIF.",
    ];
  }

  if (slug.startsWith("pdf-to-")) {
    const targetLabel = getFormatLabel(slug.replace("pdf-to-", ""));

    return [
      `Export PDF pages as ${targetLabel} files for image-only upload slots and review workflows.`,
      `Convert selected pages from long PDFs into ${targetLabel} outputs when only specific evidence pages are required.`,
      `Create ${targetLabel} page previews from documents before annotation, OCR checks, or quick sharing.`,
    ];
  }

  if (slug === "compress-image") {
    return [
      "Reduce file size for strict upload caps on forms, HR portals, and job sites.",
      "Prepare lightweight images for WhatsApp or email without obvious quality loss.",
      "Create backup variants just below size limits to avoid random validation errors.",
    ];
  }

  if (slug.startsWith("compress-")) {
    const formatLabel = getFormatLabel(slug.replace("compress-", ""));

    return [
      `Reduce ${formatLabel} files to pass strict upload caps while keeping required format compliance.`,
      `Prepare ${formatLabel} variants for messaging, email, and portal checks without converting to another format first.`,
      `Keep one approved ${formatLabel} backup just below your upload limit to avoid repeat rejection loops.`,
    ];
  }

  if (slug.startsWith("resize-")) {
    const routeTitle = getPrimaryRouteTitle(tool);
    const lowerRouteTitle = routeTitle.toLowerCase();

    return [
      `Match ${routeTitle} requirements before destination dimension checks run.`,
      `Prepare one export tuned for ${lowerRouteTitle} submissions and one backup variant with slight size margin.`,
      `Validate crop framing and text readability so ${lowerRouteTitle} uploads pass on the first attempt.`,
    ];
  }

  const conversionMatch = slug.match(/^([a-z0-9]+)-to-(jpg|png|webp|avif)$/);
  if (conversionMatch) {
    const sourceLabel = getFormatLabel(conversionMatch[1]);
    const targetLabel = getFormatLabel(conversionMatch[2]);

    return [
      `Convert ${sourceLabel} files to ${targetLabel} when destination systems reject ${sourceLabel} uploads.`,
      `Standardize mixed ${sourceLabel} assets into ${targetLabel} for cleaner handoffs across apps and devices.`,
      `Create a ${targetLabel} fallback from ${sourceLabel} originals before final portal submission.`,
    ];
  }

  const routeTitle = getPrimaryRouteTitle(tool).toLowerCase();

  return [
    `Prepare files specifically for ${routeTitle} requirements before final submission.`,
    `Create one approved ${routeTitle} output and one backup copy for retry safety.`,
    "Use this route when format, dimensions, and size checks must all pass in a single workflow.",
  ];
}

type ComparisonContent = {
  title: string;
  intro: string;
  headers: {
    left: string;
    middle: string;
    right: string;
  };
  rows: Array<{
    left: string;
    middle: string;
    right: string;
  }>;
};

type TroubleshootingContent = {
  intro: string;
  bullets: string[];
};

function getDefaultCommonUseCasesIntro(tool: ToolDefinition): string {
  const slug = tool.slug;
  const routeTitle = getPrimaryRouteTitle(tool).toLowerCase();

  const conversionMatch = slug.match(/^([a-z0-9]+)-to-(jpg|png|webp|avif)$/);
  if (conversionMatch) {
    const sourceLabel = getFormatLabel(conversionMatch[1]);
    const targetLabel = getFormatLabel(conversionMatch[2]);
    return `Use ${routeTitle} when you must replace ${sourceLabel} files with ${targetLabel} outputs for stricter compatibility rules.`;
  }

  if (slug === "image-converter") {
    return "Use this route when incoming files are mixed and your destination requires one standardized output format.";
  }

  if (slug === "image-to-pdf") {
    return "Use this route when multiple image proofs must be merged into one ordered PDF before final submission.";
  }

  if (slug.endsWith("-to-pdf")) {
    const sourceLabel = getFormatLabel(slug.replace("-to-pdf", ""));
    return `Use ${routeTitle} when a portal accepts only PDF uploads and your source documents are in ${sourceLabel} format.`;
  }

  if (slug === "pdf-to-image") {
    return "Use this route when you need image files from a PDF for image-only upload slots or quick page previews.";
  }

  if (slug.startsWith("pdf-to-")) {
    const targetLabel = getFormatLabel(slug.replace("pdf-to-", ""));
    return `Use ${routeTitle} when selected PDF pages must be exported as ${targetLabel} files for downstream checks.`;
  }

  if (slug.startsWith("compress-")) {
    return `Use ${routeTitle} when file size limits are blocking upload even though your current dimensions already match requirements.`;
  }

  if (slug.startsWith("resize-")) {
    return `Use ${routeTitle} when approval depends on exact dimensions, crop framing, and readable detail in one pass.`;
  }

  return `Use ${routeTitle} when destination validators enforce format, dimensions, and file-size checks together.`;
}

function getDefaultPrivacyParagraphs(tool: ToolDefinition): [string, string] {
  const slug = tool.slug;
  const routeTitle = getPrimaryRouteTitle(tool);

  const conversionMatch = slug.match(/^([a-z0-9]+)-to-(jpg|png|webp|avif)$/);
  if (conversionMatch) {
    const sourceLabel = getFormatLabel(conversionMatch[1]);
    const targetLabel = getFormatLabel(conversionMatch[2]);
    return [
      `Your ${sourceLabel} files are converted to ${targetLabel} directly in your browser while using ${routeTitle}, so source content stays on your device.`,
      `Review converted ${targetLabel} outputs locally before sharing to catch readability and compatibility issues without external upload processing.`,
    ];
  }

  if (slug.endsWith("-to-pdf") || slug === "image-to-pdf") {
    const sourceToken = slug === "image-to-pdf" ? "image" : slug.replace("-to-pdf", "");
    const sourceLabel = getFormatLabel(sourceToken);
    return [
      `Your ${sourceLabel} files are assembled into PDF pages inside this browser session while running ${routeTitle}; no source files are sent to external queues.`,
      "Check page order, clarity, and final file size locally before upload so sensitive submissions remain private from start to finish.",
    ];
  }

  if (slug.startsWith("pdf-to-")) {
    const targetToken = slug.replace("pdf-to-", "");
    const targetLabel = getFormatLabel(targetToken);
    return [
      `PDF page rendering for ${routeTitle} runs on-device in your browser tab, so document content is not uploaded to third-party converters.`,
      `Exported ${targetLabel} files stay local until you choose to download and share them after your own quality review.`,
    ];
  }

  if (slug.startsWith("compress-")) {
    return [
      `${routeTitle} performs compression inside your browser memory, so sensitive photos and proofs remain on your device.`,
      "You can iterate quality and size targets locally, then download only the approved output that passes your portal limits.",
    ];
  }

  if (slug.startsWith("resize-")) {
    return [
      `${routeTitle} applies dimension and crop changes locally in your browser, keeping your originals out of remote processing pipelines.`,
      "Preview framing and readability on-device before export so identity photos, signatures, and proofs are controlled entirely on your side.",
    ];
  }

  return [
    `${routeTitle} runs directly in your browser session, so source and output files stay on your device during processing.`,
    "Complete a local quality check before upload to avoid repeated rejection loops and unnecessary re-processing.",
  ];
}

function getDefaultComparisonContent(tool: ToolDefinition): ComparisonContent {
  const slug = tool.slug;
  const routeTitle = getPrimaryRouteTitle(tool);
  const routeTitleLower = routeTitle.toLowerCase();

  const conversionMatch = slug.match(/^([a-z0-9]+)-to-(jpg|png|webp|avif)$/);
  if (conversionMatch) {
    const sourceLabel = getFormatLabel(conversionMatch[1]);
    const targetLabel = getFormatLabel(conversionMatch[2]);

    return {
      title: `${sourceLabel} to ${targetLabel} decision table`,
      intro: `Use this ${sourceLabel} to ${targetLabel} table to align compatibility, readability, and size before final export.`,
      headers: { left: "Conversion factor", middle: "What to verify", right: "Quick action" },
      rows: [
        {
          left: "Source quality",
          middle: `Artifacts in ${sourceLabel} originals carry into ${targetLabel} output.`,
          right: "Start from the highest-quality source file.",
        },
        {
          left: "Destination acceptance",
          middle: `Confirm the portal accepts ${targetLabel} extension and MIME type.`,
          right: "Test one converted sample before running a full batch.",
        },
        {
          left: "Visual handling",
          middle:
            targetLabel === "JPG"
              ? `Transparency from ${sourceLabel} is flattened in JPG output.`
              : `Review edge detail after ${sourceLabel} to ${targetLabel} conversion.`,
          right:
            targetLabel === "JPG"
              ? "Switch to PNG/WebP if transparency is required."
              : "Zoom to 100 percent and inspect logos or text overlays.",
        },
        {
          left: "Upload margin",
          middle: `Keep final ${targetLabel} files slightly below hard size caps.`,
          right: "Store one approved backup for immediate re-upload.",
        },
      ],
    };
  }

  if (slug === "image-to-pdf" || slug.endsWith("-to-pdf")) {
    const sourceToken = slug === "image-to-pdf" ? "image" : slug.replace("-to-pdf", "");
    const sourceLabel = getFormatLabel(sourceToken);

    return {
      title: `${routeTitle} planning table`,
      intro: `Choose ${routeTitleLower} settings based on readability goals and strict PDF upload limits.`,
      headers: { left: "PDF setting", middle: "Best when", right: "Trade-off to watch" },
      rows: [
        {
          left: `${sourceLabel} page order`,
          middle: `Submission packets require multiple ${sourceLabel} pages in sequence.`,
          right: "Incorrect order can trigger manual rejection.",
        },
        {
          left: "Page size mode",
          middle: "Destination expects standard A4 or letter dimensions.",
          right: "Fit mode can add margins around captures.",
        },
        {
          left: "Image quality",
          middle: "Text, signatures, and seals must stay readable.",
          right: "Higher quality increases total PDF size.",
        },
        {
          left: "Final size buffer",
          middle: "Portal upload cap is strict with no tolerance.",
          right: "Target 5 to 10 percent under the published limit.",
        },
      ],
    };
  }

  if (slug === "pdf-to-image" || slug.startsWith("pdf-to-")) {
    const targetToken = slug === "pdf-to-image" ? "image" : slug.replace("pdf-to-", "");
    const targetLabel = getFormatLabel(targetToken);

    return {
      title: `${routeTitle} export table`,
      intro: `Use this ${routeTitleLower} table to balance page clarity, format compatibility, and file-size limits.`,
      headers: { left: "Export option", middle: "Best when", right: "Trade-off to watch" },
      rows: [
        {
          left: `${targetLabel} clarity`,
          middle: "Fine text and small details must remain legible.",
          right: "Higher clarity settings increase per-page size.",
        },
        {
          left: "Page selection",
          middle: "Only specific evidence pages are required for upload.",
          right: "Exporting all pages can exceed portal limits.",
        },
        {
          left: "Quality-size balance",
          middle: `Destination accepts ${targetLabel} but enforces strict KB caps.`,
          right: "Tune one quality variable at a time.",
        },
        {
          left: "Output naming",
          middle: "Multi-page uploads must preserve sequence and context.",
          right: "Use ordered names like page-01, page-02.",
        },
      ],
    };
  }

  if (slug.startsWith("compress-")) {
    const formatToken = slug.replace("compress-", "");
    const formatLabel = formatToken === "image" ? "Mixed image" : getFormatLabel(formatToken);

    return {
      title: `${routeTitle} optimization table`,
      intro: `Use this ${routeTitleLower} table to choose reduction strategy without breaking readability.`,
      headers: { left: "Compression lever", middle: "What to verify", right: "Practical move" },
      rows: [
        {
          left: `${formatLabel} quality`,
          middle: "Key details should remain clear at 100 percent preview.",
          right: "Reduce gradually instead of one aggressive step.",
        },
        {
          left: "Target size buffer",
          middle: "Portal caps can reject files at the exact published maximum.",
          right: "Aim 5 to 10 percent below the hard limit.",
        },
        {
          left: "Format acceptance",
          middle: "Some systems reject compressed files in unsupported extensions.",
          right: "Confirm accepted formats before final export.",
        },
        {
          left: "Source integrity",
          middle: "Repeated recompression compounds artifacts quickly.",
          right: "Re-run from original source on each retry.",
        },
      ],
    };
  }

  if (slug.startsWith("resize-")) {
    return {
      title: `${routeTitle} sizing table`,
      intro: `Use this ${routeTitleLower} table to lock dimensions, framing, and final upload readiness.`,
      headers: { left: "Resize factor", middle: "What to verify", right: "Quick action" },
      rows: [
        {
          left: "Width and height",
          middle: `Match exact ${routeTitleLower} dimensions from destination instructions.`,
          right: "Apply preset first, then custom correction if needed.",
        },
        {
          left: "Crop framing",
          middle: "Faces, text, and signatures must remain fully visible.",
          right: "Reframe before export to avoid clipping.",
        },
        {
          left: "Unit conversion",
          middle: "mm or cm requirements must be mapped correctly to pixels.",
          right: "Lock DPI assumption before final export.",
        },
        {
          left: "Post-resize file size",
          middle: "Dimension-compliant files can still fail size validation.",
          right: "Compress once after dimensions are finalized.",
        },
      ],
    };
  }

  const useFormatHeaders = shouldShowFormatComparison(slug);

  return {
    title: `${routeTitle} decision table`,
    intro: `Use this ${routeTitleLower} table as a final check before upload and sharing.`,
    headers: useFormatHeaders
      ? { left: "Format", middle: "Best for", right: "Watch out for" }
      : { left: "Priority", middle: "What to verify", right: "Quick action" },
    rows: useFormatHeaders
      ? [
        {
          left: "JPG",
          middle: "Broad compatibility for photos and standard uploads",
          right: "Repeated edits can reduce clarity",
        },
        {
          left: "PNG",
          middle: "Graphics, transparency, and text-heavy visuals",
          right: "Files can be larger than JPG or WebP",
        },
        {
          left: "WebP",
          middle: "Modern web delivery with lower transfer size",
          right: "Legacy validators may require JPG fallback",
        },
        {
          left: "AVIF",
          middle: "High compression at practical visual quality",
          right: "Compatibility depends on destination stack",
        },
      ]
      : [
        {
          left: "Dimensions first",
          middle: "Match the exact destination width and height",
          right: "Apply required dimensions before size tuning",
        },
        {
          left: "Format compliance",
          middle: "Confirm accepted extension and MIME type",
          right: "Convert once and keep an approved backup",
        },
        {
          left: "Size margin",
          middle: "Stay under hard limits with retry-safe headroom",
          right: "Target 5 to 10 percent below the cap",
        },
        {
          left: "Final readability",
          middle: "Check details at full zoom before upload",
          right: "Re-export from original source if softness appears",
        },
      ],
  };
}

function getDefaultTroubleshootingContent(tool: ToolDefinition): TroubleshootingContent {
  const slug = tool.slug;
  const routeTitle = getPrimaryRouteTitle(tool);
  const routeTitleLower = routeTitle.toLowerCase();

  const conversionMatch = slug.match(/^([a-z0-9]+)-to-(jpg|png|webp|avif)$/);
  if (conversionMatch) {
    const sourceLabel = getFormatLabel(conversionMatch[1]);
    const targetLabel = getFormatLabel(conversionMatch[2]);

    return {
      intro: `If ${routeTitleLower} output is still rejected, isolate format and quality blockers with this sequence.`,
      bullets: [
        `Reconvert from the original ${sourceLabel} source instead of re-editing a previously exported ${targetLabel} file.`,
        `Verify destination acceptance for ${targetLabel} extension and MIME type before changing quality settings.`,
        targetLabel === "JPG"
          ? "If transparency is required, retry with PNG or WebP instead of flattening to JPG."
          : `Inspect edge detail and overlays after ${sourceLabel} to ${targetLabel} conversion at 100 percent zoom.`,
        `Keep one approved ${targetLabel} backup with a clear filename to avoid stale-file reuploads.`,
      ],
    };
  }

  if (slug === "image-to-pdf" || slug.endsWith("-to-pdf")) {
    return {
      intro: `If ${routeTitleLower} results still fail upload checks, troubleshoot page order, quality, and size in this order.`,
      bullets: [
        "Rebuild the PDF from original images so previous compression artifacts are not carried into the new file.",
        "Confirm page sequence matches the required document order before generating the final PDF.",
        "Tune one variable at a time: page size mode first, then quality, then final size target.",
        "Save one approved PDF copy with date and size in the filename for instant resubmission.",
      ],
    };
  }

  if (slug === "pdf-to-image" || slug.startsWith("pdf-to-")) {
    const targetToken = slug === "pdf-to-image" ? "image" : slug.replace("pdf-to-", "");
    const targetLabel = getFormatLabel(targetToken);

    return {
      intro: `If ${routeTitleLower} exports are rejected, isolate the failing variable before another full rerun.`,
      bullets: [
        `Re-export only required pages first so ${targetLabel} output size is controlled per slot.`,
        "Increase clarity settings when text or signatures look soft at 100 percent zoom.",
        `Check whether the destination accepts ${targetLabel} outputs before lowering quality further.`,
        "Keep page-numbered filenames to prevent wrong-page uploads in multi-slot forms.",
      ],
    };
  }

  if (slug.startsWith("compress-")) {
    return {
      intro: `If ${routeTitleLower} output still exceeds limits, use controlled size-reduction steps instead of random retries.`,
      bullets: [
        "Switch to target-size mode for strict caps, then reduce in small increments until the file passes.",
        "Change one variable at a time so you can identify whether quality or dimensions caused rejection.",
        "If readability drops too early, restart from the original source and combine light resize with compression.",
        "Store one approved backup copy with final size in the filename for urgent re-uploads.",
      ],
    };
  }

  if (slug.startsWith("resize-")) {
    return {
      intro: `If ${routeTitleLower} output is rejected, verify dimensions, crop, and final size step by step.`,
      bullets: [
        "Re-enter exact destination width and height values from the latest rejection message.",
        "Preview framing to ensure faces, signatures, and key text are not clipped by the resize crop.",
        "When requirements are in mm or cm, confirm pixel equivalents with the correct DPI assumption.",
        "Run one final size check after resize because many portals validate dimensions and KB limits together.",
      ],
    };
  }

  return {
    intro: `If ${routeTitleLower} output is still failing, use this controlled retry flow to isolate the blocker quickly.`,
    bullets: [
      "Restart from the original source file instead of re-editing prior outputs.",
      "Adjust one variable per retry so failure causes are easy to trace.",
      "Verify extension, dimensions, and size against the destination rule set after each export.",
      "Keep one approved backup file for immediate resubmission.",
    ],
  };
}

function getDefaultLongFormSection(tool: ToolDefinition): ToolPageLongFormSection {
  const slug = tool.slug;
  const routeTitle = getPrimaryRouteTitle(tool);
  const routeTitleLower = routeTitle.toLowerCase();

  const conversionMatch = slug.match(/^([a-z0-9]+)-to-(jpg|png|webp|avif)$/);
  if (conversionMatch) {
    const sourceLabel = getFormatLabel(conversionMatch[1]);
    const targetLabel = getFormatLabel(conversionMatch[2]);

    return {
      heading: `${routeTitle} approval guide`,
      intro:
        `Reliable ${routeTitleLower} output depends on three checks: format acceptance, visual integrity, and safe size margin. Running these checks before upload usually avoids repeated rejection loops.`,
      bullets: [
        `Verify that the destination explicitly accepts ${targetLabel} extension and MIME type before converting your full batch.`,
        `Convert from original ${sourceLabel} files each time so previously compressed artifacts are not carried into the new output.`,
        targetLabel === "JPG"
          ? `If the source ${sourceLabel} has transparency, compare JPG and PNG outputs because flattened backgrounds can break logo and signature use cases.`
          : `Review text edges and overlays after ${sourceLabel} to ${targetLabel} conversion at 100 percent zoom before final download.`,
        `Keep one high-quality ${targetLabel} export for archive use and one optimized version for strict upload limits.`,
        `Use clear naming such as destination-format-version so reviewers always upload the right converted file first.`,
      ],
      closing:
        `This ${routeTitleLower} checklist reduces avoidable retries and keeps quality decisions predictable under deadline pressure.`,
    };
  }

  if (slug === "image-converter") {
    return {
      heading: "Image converter workflow guide",
      intro:
        "Universal conversion works best when you decide target format by destination rules first, then optimize size and visual quality as a second step.",
      bullets: [
        "Group files by final destination so each batch uses one output format rather than mixing JPG, PNG, and WebP unnecessarily.",
        "For text-heavy graphics or signatures, validate PNG or high-quality WebP before committing to JPG output.",
        "When compatibility is uncertain, generate a fallback JPG copy along with your optimized format variant.",
        "Check both extension and metadata in strict portal workflows where renamed files can still be rejected.",
        "Keep a reusable naming convention for converted files to prevent stale uploads during revision cycles.",
      ],
      closing:
        "A format-first strategy keeps conversion decisions consistent and reduces last-mile submission failures.",
    };
  }

  if (slug === "image-to-pdf" || slug.endsWith("-to-pdf")) {
    const sourceToken = slug === "image-to-pdf" ? "image" : slug.replace("-to-pdf", "");
    const sourceLabel = getFormatLabel(sourceToken);

    return {
      heading: `${routeTitle} submission guide`,
      intro:
        `Strong ${routeTitleLower} output is mostly about page order, readability, and controlled file size. A short preflight review prevents most PDF rejection cycles.`,
      bullets: [
        `Arrange ${sourceLabel} inputs in final document order before generation so front/back and annex pages do not get swapped.`,
        "Use one page mode consistently across the file to avoid mixed framing that looks unprofessional in manual review.",
        "Inspect text fields, signatures, and seals at normal zoom before download instead of relying only on thumbnails.",
        "If file size is high, remove duplicate pages first and then reduce quality in small steps.",
        "Keep one approved PDF copy and one lightweight fallback copy for portals with variable size behavior.",
      ],
      closing:
        `Treat ${routeTitleLower} as a document assembly workflow, not only a conversion step, and approval rates improve quickly.`,
    };
  }

  if (slug === "pdf-to-image" || slug.startsWith("pdf-to-")) {
    const targetToken = slug === "pdf-to-image" ? "image" : slug.replace("pdf-to-", "");
    const targetLabel = getFormatLabel(targetToken);

    return {
      heading: `${routeTitle} extraction guide`,
      intro:
        `Most ${routeTitleLower} issues are caused by exporting unnecessary pages, using the wrong output quality, or missing per-page upload constraints.`,
      bullets: [
        `Extract only required pages first so ${targetLabel} outputs stay lightweight and easier to map to upload slots.`,
        "Raise quality for text-heavy pages before changing format, because clarity failures often appear before size failures.",
        `Validate that ${targetLabel} is accepted by the destination to avoid perfect exports that fail extension checks.`,
        "Name outputs with page numbers to keep sequence intact during multi-file submissions.",
        "Store one reviewed export set as a backup to avoid reconverting the same PDF repeatedly.",
      ],
      closing:
        `A page-by-page approach keeps ${routeTitleLower} results more predictable than bulk export with generic defaults.`,
    };
  }

  if (slug.startsWith("compress-")) {
    const formatToken = slug.replace("compress-", "");
    const formatLabel = formatToken === "image" ? "mixed image" : getFormatLabel(formatToken);

    return {
      heading: `${routeTitle} quality-size guide`,
      intro:
        `Successful ${routeTitleLower} output comes from controlled iteration, not extreme one-step reduction. Preserve readability while moving steadily below hard size caps.`,
      bullets: [
        `Start from original ${formatLabel} files and avoid recompressing previously compressed outputs.`,
        "Use target-size mode for strict limits, then move in small increments to identify the practical threshold.",
        "Check readability at 100 percent zoom after each pass, especially for faces, signatures, and document text.",
        "If compression alone fails, combine slight dimension reduction with a fresh compression pass.",
        "Save passing files with format and size in the filename for instant reuse in future submissions.",
      ],
      closing:
        `This method keeps ${routeTitleLower} outputs compliant without collapsing useful detail.`,
    };
  }

  if (slug.startsWith("resize-")) {
    return {
      heading: `${routeTitle} dimension accuracy guide`,
      intro:
        `Consistent ${routeTitleLower} approval requires exact dimensions, clean crop framing, and a final size check before upload.`,
      bullets: [
        "Enter the destination width and height exactly as published and avoid silent rounding between units.",
        "Use presets as a baseline, then fine-tune custom values when portal validation is strict.",
        "Review crop output for clipped text, signatures, or face boundaries before exporting the final file.",
        "When using mm or cm instructions, confirm pixel equivalents with the intended DPI assumption.",
        "Perform one final KB check after resizing because many systems validate size and dimensions together.",
      ],
      closing:
        `A repeatable ${routeTitleLower} checklist reduces rejection cycles more effectively than trial-and-error resizing.`,
    };
  }

  return {
    heading: `${routeTitle} execution guide`,
    intro:
      `Use a structured ${routeTitleLower} workflow: confirm destination requirements, export from original sources, and validate quality before upload.`,
    bullets: [
      "Capture current destination rules for format, dimensions, and size before you begin processing.",
      "Apply one major change at a time so the cause of success or failure remains clear.",
      "Validate visual quality at full zoom instead of relying on thumbnail previews.",
      "Keep one approved output and one fallback variant to handle validator inconsistencies.",
      "Archive your accepted settings so repeat tasks can be completed quickly with fewer retries.",
    ],
    closing:
      `This process keeps ${routeTitleLower} outputs consistent, review-ready, and faster to re-submit when required.`,
  };
}

function getToolIcon(slug: string): LucideIcon {
  if (slug === "image-converter") return RefreshCw;
  if (slug.includes("-to-pdf") || slug === "image-to-pdf") return FileText;
  if (slug.includes("compress")) return Shrink;
  if (slug.includes("resize")) return Ruler;
  if (slug.startsWith("heic")) return Smartphone;
  return FileImage;
}

export function ToolPageShell({
  tool,
  children,
  showFaq = false,
  footerPaddingClassName = "pb-14",
}: ToolPageShellProps) {
  const faqs = showFaq ? getToolFaqs(tool) : undefined;
  const howTo = getToolHowTo(tool);
  const hubTool = getToolHub(tool);
  const siblingRoutes = getToolSiblingRoutes(tool);
  const widgetGroup = getToolWidgetGroup(tool);
  // Build "Continue to..." tools ordered by relevance:
  // 1. Explicit related tools (curated, most intent-relevant)
  // 2. Hub tool (category entry point)
  // 3. Sibling routes (same workflow family, already respects related priority)
  // 4. Widget group tools (format-specific shortcuts)
  const explicitRelated = (tool.related ?? []).map((slug) => getTool(slug));
  const continueToTools = [
    ...explicitRelated,
    hubTool,
    ...siblingRoutes,
    ...(widgetGroup?.tools ?? []),
  ]
    .filter((candidate) => candidate.slug !== tool.slug)
    .filter((candidate, index, list) => list.findIndex((item) => item.slug === candidate.slug) === index)
    .slice(0, 12);
  const relatedGuides = BLOG_POSTS
    .filter((post) => post.hubToolPaths.includes(tool.path))
    .slice(0, 2);
  const toolUseCases = getToolUseCases(tool);
  const contentOverride = TOOL_PAGE_SHELL_OVERRIDES[tool.slug];
  const defaultCommonUseCasesIntro = getDefaultCommonUseCasesIntro(tool);
  const defaultPrivacyParagraphs = getDefaultPrivacyParagraphs(tool);
  const defaultComparison = getDefaultComparisonContent(tool);
  const defaultTroubleshooting = getDefaultTroubleshootingContent(tool);
  const defaultLongFormSection = getDefaultLongFormSection(tool);
  const commonUseCasesIntro =
    contentOverride?.commonUseCasesIntro ??
    defaultCommonUseCasesIntro;
  const privacyParagraphs =
    contentOverride?.privacyParagraphs ??
    defaultPrivacyParagraphs;
  const troubleshootingIntro =
    contentOverride?.troubleshootingIntro ??
    defaultTroubleshooting.intro;
  const troubleshootingBullets =
    contentOverride?.troubleshootingBullets ??
    defaultTroubleshooting.bullets;
  const comparisonTitle = contentOverride?.comparisonTable?.title ?? defaultComparison.title;
  const comparisonIntro =
    contentOverride?.comparisonTable?.intro ??
    defaultComparison.intro;
  const comparisonHeaders = contentOverride?.comparisonTable?.headers ?? defaultComparison.headers;
  const comparisonRows = contentOverride?.comparisonTable?.rows ?? defaultComparison.rows;
  const longFormSection = contentOverride?.longFormSection ?? defaultLongFormSection;
  const guideSections = TOOL_GUIDES[tool.slug]?.sections ?? [];

  const formatInsight = getFormatInsight(tool);

  // Deterministic section headings to avoid clone-like repetition
  const useCaseHeadings = ["Common use cases", "When to use this route", "Typical scenarios"];
  const troubleshootingHeadings = ["Still getting upload errors?", "Troubleshooting rejection issues", "Fixing upload failures"];
  
  const headingIndex = getDeterministicIndex(tool.slug, 3);
  const useCasesHeading = useCaseHeadings[headingIndex];
  const troubleshootHeading = troubleshootingHeadings[headingIndex];

  return (
    <>
      <ToolSchema tool={tool} />
      {children}
      <div className={`mx-auto w-full max-w-6xl px-4 ${footerPaddingClassName} sm:px-6 lg:px-8`}>
        {continueToTools.length > 0 ? (
          <section
            className="tool-shell-offscreen mt-6 rounded-3xl border border-[#d4cfc4] bg-white p-6 sm:p-7"
            aria-labelledby="related-tools-heading"
          >
            <ContinueToolsPrefetch hrefs={continueToTools.map((nextTool) => nextTool.path)} />

            <div className="flex items-end justify-between gap-3">
              <h2
                id="related-tools-heading"
                className="text-2xl font-bold tracking-[-0.02em] text-[#1c1a14]"
              >
                Related tools
              </h2>
              <span className="text-xs text-[#6b6760] [font-family:var(--font-jetbrains-mono),monospace]">
                {continueToTools.length} tools
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {continueToTools.map((nextTool) => {
                const Icon = getToolIcon(nextTool.slug);

                return (
                  <Link
                    key={nextTool.slug}
                    href={nextTool.path}
                    prefetch={false}
                    className="group flex items-center justify-between rounded-2xl border border-[#d4cfc4] bg-[#fffdf9] px-4 py-3 transition hover:-translate-y-0.5 hover:border-[#e8672a] hover:shadow-[0_8px_24px_rgba(28,26,20,0.08)]"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#e8e1d6] bg-[#fff7f2] text-[#a34a24]">
                        <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold leading-6 text-[#1c1a14]">
                          {nextTool.title.split("—")[0].trim()}
                        </span>
                      </span>
                    </span>
                    <span
                      className="ml-3 shrink-0 text-base font-semibold text-[#8b8175] transition group-hover:translate-x-0.5 group-hover:text-[#1c1a14]"
                      aria-hidden="true"
                    >
                      &gt;
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        ) : null}

        <section
          className="tool-shell-offscreen mt-6 rounded-3xl border border-[#d4cfc4] bg-white p-6 sm:p-7"
          aria-labelledby={`${tool.slug}-howto-heading`}
        >
          <h2
            id={`${tool.slug}-howto-heading`}
            className="text-2xl font-bold tracking-[-0.02em] text-[#1c1a14]"
          >
            {howTo.name}
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#6b6760]">{howTo.description}</p>

          <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {howTo.steps.map((step, index) => (
              <li
                key={step.id}
                id={step.id}
                className="rounded-2xl border border-[#d4cfc4] bg-[#fffdf9] p-4"
              >
                <span className="inline-flex rounded-full border border-[#edcfbe] bg-[#fff3ed] px-2 py-0.5 text-[11px] font-semibold text-[#a34a24]">
                  Step {index + 1}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#1c1a14]">{step.name}</h3>
                <p className="mt-2 text-sm leading-7 text-[#6b6760]">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="tool-shell-offscreen mt-6 rounded-3xl border border-[#d4cfc4] bg-white p-6 sm:p-7">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#1c1a14]">{useCasesHeading}</h2>
          <p className="mt-3 text-sm leading-7 text-[#6b6760]">{commonUseCasesIntro}</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6b6760]">
            {toolUseCases.map((useCase) => (
              <li key={useCase}>{useCase}</li>
            ))}
          </ul>
        </section>

        <section
          role="note"
          className="tool-shell-offscreen privacy-note mt-6 rounded-3xl border border-[#f0c7b0] bg-[#fff7f2] p-6 sm:p-7"
        >
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#1c1a14]">Privacy and on-device processing</h2>
          {privacyParagraphs.map((paragraph, index) => (
            <p key={`${tool.slug}-privacy-${index}`} className="mt-3 text-sm leading-7 text-[#6b6760]">
              {paragraph}
            </p>
          ))}
        </section>

        <section className="tool-shell-offscreen mt-6 rounded-3xl border border-[#d4cfc4] bg-white p-6 sm:p-7">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#1c1a14]">{comparisonTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-[#6b6760]">{comparisonIntro}</p>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#d4cfc4] text-left text-[#6b6760]">
                  <th className="px-3 py-2 font-semibold">{comparisonHeaders.left}</th>
                  <th className="px-3 py-2 font-semibold">{comparisonHeaders.middle}</th>
                  <th className="px-3 py-2 font-semibold">{comparisonHeaders.right}</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, index) => (
                  <tr
                    key={`${row.left}-${index}`}
                    className={index < comparisonRows.length - 1 ? "border-b border-[#ece7dd] text-[#1c1a14]" : "text-[#1c1a14]"}
                  >
                    <td className="px-3 py-2 font-semibold">{row.left}</td>
                    <td className="px-3 py-2">{row.middle}</td>
                    <td className="px-3 py-2">{row.right}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {longFormSection ? (
          <section className="tool-shell-offscreen mt-6 rounded-3xl border border-[#d4cfc4] bg-white p-6 sm:p-7">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#1c1a14]">{longFormSection.heading}</h2>
            <p className="mt-3 text-sm leading-7 text-[#6b6760]">{longFormSection.intro}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6b6760]">
              {longFormSection.bullets.map((bullet, index) => (
                <li key={`${tool.slug}-longform-${index}`}>{bullet}</li>
              ))}
            </ul>
            {longFormSection.closing ? (
              <p className="mt-3 text-sm leading-7 text-[#6b6760]">{longFormSection.closing}</p>
            ) : null}
          </section>
        ) : null}

        {guideSections.map((section, sectionIndex) => (
          <section
            key={`${tool.slug}-guide-${sectionIndex}`}
            className="tool-shell-offscreen mt-6 rounded-3xl border border-[#d4cfc4] bg-white p-6 sm:p-7"
          >
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#1c1a14]">{section.heading}</h2>
            {section.paragraphs.map((paragraph, paragraphIndex) => (
              <p
                key={`${tool.slug}-guide-${sectionIndex}-p-${paragraphIndex}`}
                className="mt-3 text-sm leading-7 text-[#6b6760]"
              >
                {paragraph}
              </p>
            ))}
            {section.bullets ? (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6b6760]">
                {section.bullets.map((bullet, bulletIndex) => (
                  <li key={`${tool.slug}-guide-${sectionIndex}-b-${bulletIndex}`}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        <section className="tool-shell-offscreen mt-6 rounded-3xl border border-[#d4cfc4] bg-white p-6 sm:p-7">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#1c1a14]">{troubleshootHeading}</h2>
          <p className="mt-3 text-sm leading-7 text-[#6b6760]">{troubleshootingIntro}</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6b6760]">
            {troubleshootingBullets.map((bullet, index) => (
              <li key={`${tool.slug}-troubleshoot-${index}`}>{bullet}</li>
            ))}
          </ul>
        </section>

        {formatInsight ? (
          <section
            role="note"
            className="tool-shell-offscreen mt-6 rounded-3xl border border-[#d4e1cc] bg-[#f7fbf5] p-6 sm:p-7"
          >
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#1c1a14]">Format insight</h2>
            <p className="mt-3 text-sm leading-7 text-[#5c6e53]">
              {formatInsight}
            </p>
          </section>
        ) : null}

        <section className="tool-shell-offscreen mt-6 rounded-3xl border border-[#d4cfc4] bg-white p-6 sm:p-7">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#1c1a14]">Guides for this workflow</h2>
          <p className="mt-3 text-sm leading-7 text-[#6b6760]">
            Read one focused guide before final upload to avoid common rejection mistakes.
          </p>
          {relatedGuides.length > 0 ? (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {relatedGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/blog/${guide.slug}`}
                  prefetch
                  className="rounded-2xl border border-[#d4cfc4] bg-[#fffdf9] p-4 transition hover:-translate-y-0.5 hover:border-[#e8672a] hover:shadow-[0_8px_24px_rgba(28,26,20,0.08)]"
                >
                  <h3 className="text-sm font-bold leading-6 text-[#1c1a14]">{guide.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-[#6b6760]">{guide.description}</p>
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm leading-7 text-[#6b6760]">
              Browse all practical walkthroughs in the{" "}
              <Link
                href="/blog"
                prefetch
                className="font-semibold text-[#1c1a14] underline-offset-2 hover:text-[#c75322] hover:underline"
              >
                Image Tools blog
              </Link>
              {" "}to find route-specific examples and troubleshooting patterns.
            </p>
          )}
        </section>

        {showFaq ? (
          <div className="tool-shell-offscreen mt-16 sm:mt-10">
            <ToolFaqSection faqs={faqs} heading={tool.faqHeading} />
          </div>
        ) : null}
      </div>
    </>
  );
}
