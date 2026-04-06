export type ToolPageComparisonHeaders = {
  left: string;
  middle: string;
  right: string;
};

export type ToolPageComparisonRow = {
  left: string;
  middle: string;
  right: string;
};

export type ToolPageComparisonTable = {
  title?: string;
  intro?: string;
  headers?: ToolPageComparisonHeaders;
  rows: ToolPageComparisonRow[];
};

export type ToolPageShellContentOverride = {
  commonUseCasesIntro?: string;
  privacyParagraphs?: [string, ...string[]];
  comparisonTable?: ToolPageComparisonTable;
  troubleshootingIntro?: string;
  troubleshootingBullets?: [string, ...string[]];
};

export const TOOL_PAGE_SHELL_OVERRIDES: Record<string, ToolPageShellContentOverride> = {
  "image-converter": {
    commonUseCasesIntro:
      "Use this route when source files arrive in mixed extensions and your destination accepts only one output format.",
    privacyParagraphs: [
      "Your originals and converted outputs stay inside this browser tab while format conversion runs. Nothing is sent to remote conversion servers.",
      "If files include contracts, invoices, or internal creative assets, you can normalize formats locally, review previews, and download only approved versions.",
    ],
    comparisonTable: {
      title: "Output format decision table",
      intro: "Match destination rules to the right output format before batch conversion to reduce rejections.",
      headers: { left: "Output format", middle: "Strong fit", right: "Limit to watch" },
      rows: [
        {
          left: "JPG",
          middle: "General photo uploads and legacy portal compatibility",
          right: "No transparency support for logos or cutouts",
        },
        {
          left: "PNG",
          middle: "Documents, signatures, and graphics that need sharp edges",
          right: "Larger files can hit strict upload caps",
        },
        {
          left: "WebP",
          middle: "Modern web delivery with practical quality-size balance",
          right: "Some older validators still reject WebP",
        },
        {
          left: "AVIF",
          middle: "Aggressive compression where platform support is confirmed",
          right: "Legacy apps may not decode AVIF reliably",
        },
      ],
    },
    troubleshootingIntro:
      "If conversion succeeds but the destination still rejects the file, use this format-specific escalation flow.",
    troubleshootingBullets: [
      "Confirm both extension and MIME type match the accepted list; renamed files are often rejected by strict validators.",
      "For logos or signatures with transparency, switch output from JPG to PNG or lossless WebP before retrying upload.",
      "When AVIF or WebP fails on older systems, export a JPG fallback at the same dimensions and test once.",
      "Remove previous failed attachments from the form before re-upload so cached validation state does not block the new file.",
    ],
  },
  "pdf-to-image": {
    commonUseCasesIntro:
      "Use this route when a portal only accepts image uploads but your source document is currently a PDF.",
    privacyParagraphs: [
      "Your PDF contents, including scanned IDs and signed documents, never leave your browser tab during conversion.",
      "Each page is rendered locally so you can check readability first and download only the pages and formats you actually need.",
    ],
    comparisonTable: {
      title: "PDF page export trade-off table",
      intro: "Pick an export format based on text clarity needs and final upload size limits.",
      headers: { left: "Export choice", middle: "Quality result", right: "Size impact" },
      rows: [
        {
          left: "PNG pages",
          middle: "Best for fine text, signatures, and stamp clarity",
          right: "Largest output size per page",
        },
        {
          left: "JPG high quality",
          middle: "Strong visual detail with manageable size",
          right: "Still heavier than medium JPG on multi-page sets",
        },
        {
          left: "JPG medium quality",
          middle: "Balanced option for routine portal uploads",
          right: "Tiny text can soften if pushed too low",
        },
        {
          left: "WebP pages",
          middle: "Smaller files with good perceived quality",
          right: "Older upload systems may not accept WebP",
        },
      ],
    },
    troubleshootingIntro:
      "If exported pages still fail checks, isolate whether the blocker is clarity, format, or file size.",
    troubleshootingBullets: [
      "For blurry text, re-export the affected page as PNG or raise JPG quality before changing any other setting.",
      "If one page exceeds the limit, export only required pages or split the PDF instead of converting the full document each time.",
      "Check orientation after export; rotated pages can fail OCR or manual review despite acceptable size.",
      "Name outputs by page order, for example form-page-1.jpg, to prevent wrong-page uploads in multi-slot workflows.",
    ],
  },
  "image-to-pdf": {
    commonUseCasesIntro:
      "Use this route when scattered screenshots and photos must become one ordered PDF for a single submission slot.",
    privacyParagraphs: [
      "Your images are assembled into PDF pages entirely in your browser session, without being uploaded to external processing servers.",
      "This local flow is useful for IDs, receipts, and proof bundles where page order and readable details matter.",
    ],
    comparisonTable: {
      title: "Image to PDF quality-size table",
      intro: "Choose page layout and quality settings based on readability requirements and strict upload caps.",
      headers: { left: "Setting choice", middle: "Best when", right: "Trade-off" },
      rows: [
        {
          left: "A4 fit-to-page",
          middle: "Portals expect standard printable page dimensions",
          right: "Margins and scaling can increase total page count",
        },
        {
          left: "Original-size pages",
          middle: "You must preserve capture framing exactly",
          right: "Mixed page dimensions can look inconsistent",
        },
        {
          left: "Higher image quality",
          middle: "Fine text, seals, and signatures need crisp output",
          right: "Larger final PDF size",
        },
        {
          left: "Balanced quality",
          middle: "Routine uploads under moderate size limits",
          right: "Low-light details may soften slightly",
        },
      ],
    },
    troubleshootingIntro:
      "If the generated PDF is rejected, debug in this order: size, framing, then page sequence.",
    troubleshootingBullets: [
      "If the PDF is too large, lower image quality first and remove duplicate or blank photos before regenerating.",
      "When content appears cropped, switch fit mode or orientation so each image fully fits inside the page frame.",
      "Confirm front-back document order before export; swapped pages often trigger manual rejection.",
      "Open the final PDF at 100 percent zoom and verify numbers, names, signatures, and QR codes are readable.",
    ],
  },
  "resize-image": {
    commonUseCasesIntro:
      "Use this route when approval depends on exact dimensions and crop framing, not only on file size.",
    privacyParagraphs: [
      "Your passport photos and Aadhaar scans are processed entirely in your device memory and stay local to this browser session.",
      "No resize data is sent to external servers, so you can test presets and custom values safely before upload.",
    ],
    comparisonTable: {
      title: "Resize planning table",
      intro: "Pick the right measurement unit and preset strategy before export to prevent dimension mismatch errors.",
      headers: { left: "Resize factor", middle: "When to use", right: "Quality impact" },
      rows: [
        {
          left: "Pixels (px)",
          middle: "Portal provides exact width x height requirements",
          right: "Most predictable output with minimal ambiguity",
        },
        {
          left: "Millimeters (mm)",
          middle: "ID and print specs are written in physical size",
          right: "Incorrect DPI assumptions can miss pixel targets",
        },
        {
          left: "Centimeters (cm)",
          middle: "Studio instructions and offline forms use cm",
          right: "Needs careful DPI mapping for digital upload checks",
        },
        {
          left: "Preset templates",
          middle: "Passport, Aadhaar, signature, and social image slots",
          right: "Fast workflow, but always verify face crop and headroom",
        },
      ],
    },
    troubleshootingIntro:
      "If resized files are still rejected, verify unit conversion and crop boundaries before another export.",
    troubleshootingBullets: [
      "When a portal specifies pixel values, enter px directly instead of mm or cm to avoid rounding mismatches.",
      "If a preset fails validation, switch to custom width and height and mirror the exact numbers from the rejection message.",
      "Avoid repeatedly resizing the same output file; restart from the original image to preserve detail.",
      "Recheck final KB size after resizing because many portals validate dimensions and file size together.",
    ],
  },
  "compress-image": {
    commonUseCasesIntro:
      "Use this route when strict KB limits block submission even after your image dimensions are already correct.",
    privacyParagraphs: [
      "Compression runs locally in your browser, so receipts, IDs, and other sensitive uploads stay on your device.",
      "You can iterate toward a target size with local previews before downloading the passing version for submission.",
    ],
    comparisonTable: {
      title: "Compression behavior table",
      intro: "Compression gains vary by format and image type, so choose strategy by expected reduction potential.",
      headers: { left: "Format", middle: "Typical compression gain", right: "Best move" },
      rows: [
        {
          left: "JPG",
          middle: "Around 20 to 70 percent on camera photos",
          right: "Lower quality gradually and monitor text and face clarity",
        },
        {
          left: "PNG",
          middle: "Around 5 to 45 percent on graphics and screenshots",
          right: "If allowed, convert to JPG or WebP for bigger reductions",
        },
        {
          left: "WebP",
          middle: "Around 10 to 50 percent on mixed-content images",
          right: "Good for web use, but verify portal format acceptance",
        },
        {
          left: "AVIF",
          middle: "Often already optimized, extra gains around 5 to 30 percent",
          right: "Use small quality steps to avoid gradient banding",
        },
      ],
    },
    troubleshootingIntro:
      "If compressed output still fails, tune by target size and format acceptance instead of random retries.",
    troubleshootingBullets: [
      "If compressed output still exceeds the portal limit, switch from quality mode to target-KB mode and reduce in 10KB increments.",
      "When size drops but upload still fails, confirm the portal accepts the current format and convert if necessary.",
      "If detail becomes unreadable before hitting target size, reduce dimensions slightly and recompress from the original source.",
      "Keep one passing file labeled with final size and format so future reuploads use the approved version immediately.",
    ],
  },
};