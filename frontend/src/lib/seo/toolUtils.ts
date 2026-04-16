import type { FaqItem, ToolDefinition, ToolHowTo, ToolHowToStep } from "@/lib/seo/types";
import { TOOLS, getTool } from "@/lib/seo/toolData";
import { normalizeSeoText } from "@/lib/seo/normalize";


function normalizeToolNameForFaq(title: string): string {
  // Titles use an em dash to separate the primary name from the descriptor.
  // Normalize common mojibake variants so we still extract the correct primary title.
  const cleaned = normalizeSeoText(title);
  return cleaned.replace(/\s+(?:—|-)\s+.*$/, "").trim();
}

function buildDefaultFaqs(tool: ToolDefinition): FaqItem[] {
  const toolName = normalizeToolNameForFaq(tool.title);
  const workflowFamily = getToolWorkflowFamily(tool);
  const primaryRelatedTool = tool.related?.[0]
    ? normalizeToolNameForFaq(getTool(tool.related[0]).title)
    : "the related tool";
  const secondaryRelatedTool = tool.related?.[1]
    ? normalizeToolNameForFaq(getTool(tool.related[1]).title)
    : primaryRelatedTool;

  if (workflowFamily === "universal-convert") {
    return [
      {
        question: `What is the fastest way to use ${toolName}?`,
        answer:
          "Upload one or more images, choose the output format, and download converted files directly from your browser.",
      },
      {
        question: "Which file formats are supported in this converter?",
        answer:
          "It supports common image formats including JPG, PNG, WebP, AVIF, and HEIC/HEIF, based on browser support.",
      },
      {
        question: "Are my files uploaded while converting?",
        answer:
          "No. Conversion runs in-browser so your files stay on your device during processing.",
      },
      {
        question: `Can I optimize output after conversion?`,
        answer:
          `Yes. After conversion you can open ${primaryRelatedTool} or ${secondaryRelatedTool} for size or dimension adjustments.`,
      },
      {
        question: "Does this tool work on mobile browsers?",
        answer:
          "Yes. It works on modern Android and iPhone browsers and also on desktop.",
      },
      {
        question: "Do I need an account to convert images?",
        answer:
          "No account or app install is required. Open the tool, process files, and download results instantly.",
      },
    ];
  }

  if (workflowFamily === "format-convert") {
    return [
      {
        question: `How do I convert files with ${toolName}?`,
        answer:
          "Upload source files, keep default quality or tune settings, then export the converted output.",
      },
      {
        question: "Will conversion reduce image quality?",
        answer:
          "Quality depends on output format and settings. One clean conversion is usually sufficient for practical uploads.",
      },
      {
        question: "Can I convert multiple images at once?",
        answer:
          "Yes, where browser memory allows. For large batches, process in smaller sets for stability.",
      },
      {
        question: "Are converted files private?",
        answer:
          "Yes. Processing happens in your browser and files are not sent to an external upload server.",
      },
      {
        question: `What if the output file is still too large?`,
        answer:
          `After conversion, use ${primaryRelatedTool} to reduce size or ${secondaryRelatedTool} for target-specific adjustments.`,
      },
      {
        question: "Can I use this converter from phone?",
        answer:
          "Yes. The workflow is optimized for both mobile and desktop browsers.",
      },
    ];
  }

  if (workflowFamily === "image-to-pdf") {
    return [
      {
        question: `How do I create a PDF with ${toolName}?`,
        answer:
          "Upload one or more images, arrange their order, set page options, and export a final PDF.",
      },
      {
        question: "Can I combine multiple images into one PDF?",
        answer:
          "Yes. Add all pages together, reorder if needed, and download one consolidated document.",
      },
      {
        question: "How can I avoid rejection on upload portals?",
        answer:
          "Verify page order, readability, and final file size before submission.",
      },
      {
        question: "Does conversion happen on-device?",
        answer:
          "Yes. Image processing and PDF generation happen in your browser session.",
      },
      {
        question: `Can I reduce PDF source image size first?`,
        answer:
          `Yes. Use ${primaryRelatedTool} before PDF creation when source files are very large.`,
      },
      {
        question: "Is this usable on mobile?",
        answer:
          "Yes. You can create PDFs from phone browsers and download immediately.",
      },
    ];
  }

  if (workflowFamily === "pdf-to-image") {
    return [
      {
        question: `How do I convert PDF pages using ${toolName}?`,
        answer:
          "Upload a PDF, choose output format and quality, then export pages as images.",
      },
      {
        question: "Can I download all converted pages at once?",
        answer:
          "Yes. You can usually download page outputs individually or in one batch.",
      },
      {
        question: "Which format is best for document pages?",
        answer:
          "PNG is useful for crisp text, JPG for smaller size, and WebP/AVIF for stronger compression.",
      },
      {
        question: "Will page quality remain readable?",
        answer:
          "Yes, if you use practical quality settings and verify text at full zoom after export.",
      },
      {
        question: `Can I convert extracted pages back to PDF later?`,
        answer:
          `Yes. Use ${primaryRelatedTool} when you need to reassemble image pages into a PDF.`,
      },
      {
        question: "Are uploaded PDFs stored externally?",
        answer:
          "No. Conversion runs in-browser for private processing.",
      },
    ];
  }

  if (workflowFamily === "compress") {
    return [
      {
        question: `How should I use ${toolName} for best results?`,
        answer:
          "Compress in small steps and stop as soon as target size is reached with acceptable clarity.",
      },
      {
        question: "Should I use one heavy compression pass or multiple small passes?",
        answer:
          "Multiple controlled adjustments usually preserve readability better than one extreme pass.",
      },
      {
        question: "Can compression help with strict upload limits?",
        answer:
          "Yes. Keep final size slightly below the limit to avoid validation edge-case failures.",
      },
      {
        question: "What should I verify before uploading compressed output?",
        answer:
          "Check face/text clarity at full zoom and confirm final file size after export.",
      },
      {
        question: `What if I also need exact dimensions?`,
        answer:
          `Use ${primaryRelatedTool} when dimension compliance is required along with size reduction.`,
      },
      {
        question: "Is compression private and app-free?",
        answer:
          "Yes. Processing happens in-browser and no app installation is required.",
      },
    ];
  }

  return [
    {
      question: `How do I use ${toolName} correctly?`,
      answer:
        `Upload your file, choose the required dimension and settings, then export and verify before upload.`,
    },
    {
      question: "What is the right sequence for resize workflows?",
      answer:
        "Set dimensions first, then adjust quality or size target to reduce rejection risk.",
    },
    {
      question: "Can I use presets and custom dimensions together?",
      answer:
        "Yes. Start with a preset and fine-tune custom width and height if your portal requires exact values.",
    },
    {
      question: "How do I keep quality while resizing?",
      answer:
        "Avoid excessive downscaling in one step and confirm details at full zoom after export.",
    },
    {
      question: `Do I need additional tools after resize?`,
      answer:
        `If size is still high, open ${primaryRelatedTool} for controlled compression.`,
    },
    {
      question: "Does it support mobile uploads and no-app usage?",
      answer:
        "Yes. The workflow runs directly in modern mobile and desktop browsers.",
    },
  ];
}

function normalizeFaqText(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function uniqueFaqItems(items: FaqItem[]): FaqItem[] {
  const seen = new Set<string>();
  const normalized: FaqItem[] = [];

  for (const item of items) {
    const question = normalizeFaqText(item.question);
    const answer = normalizeFaqText(item.answer);

    if (!question || !answer) {
      continue;
    }

    const key = question.toLowerCase();
    if (seen.has(key)) {
      continue;
    }

    seen.add(key);
    normalized.push({ question, answer });
  }

  return normalized;
}

export function getToolFaqs(tool: ToolDefinition): FaqItem[] {
  const fallbackFaqs = buildDefaultFaqs(tool);
  const customFaqs = tool.faqs ?? [];
  const mergedFaqs = uniqueFaqItems([...customFaqs, ...fallbackFaqs]);

  if (mergedFaqs.length <= 6) {
    return mergedFaqs;
  }

  return mergedFaqs.slice(0, 6);
}

type ToolWorkflowFamily =
  | "universal-convert"
  | "format-convert"
  | "image-to-pdf"
  | "pdf-to-image"
  | "compress"
  | "resize";

function getToolWorkflowFamily(tool: ToolDefinition): ToolWorkflowFamily {
  if (tool.slug === "image-converter") {
    return "universal-convert";
  }

  if (/^pdf-to-/.test(tool.slug)) {
    return "pdf-to-image";
  }

  if (tool.slug === "image-to-pdf" || /-to-pdf$/.test(tool.slug)) {
    return "image-to-pdf";
  }

  if (tool.slug.startsWith("compress-")) {
    return "compress";
  }

  if (tool.slug.startsWith("resize-")) {
    return "resize";
  }

  return "format-convert";
}

const TOOL_HUB_SLUG_BY_WORKFLOW: Record<ToolWorkflowFamily, ToolDefinition["slug"]> = {
  "universal-convert": "image-converter",
  "format-convert": "image-converter",
  "image-to-pdf": "image-to-pdf",
  "pdf-to-image": "pdf-to-image",
  compress: "compress-image",
  resize: "resize-image",
};

function uniqueToolsBySlug(items: ToolDefinition[]): ToolDefinition[] {
  const seen = new Set<string>();
  const unique: ToolDefinition[] = [];

  for (const item of items) {
    if (seen.has(item.slug)) {
      continue;
    }

    seen.add(item.slug);
    unique.push(item);
  }

  return unique;
}

export function getToolHub(tool: ToolDefinition): ToolDefinition {
  const workflowFamily = getToolWorkflowFamily(tool);
  const hubSlug = TOOL_HUB_SLUG_BY_WORKFLOW[workflowFamily];
  return getTool(hubSlug);
}

export function getToolSiblingRoutes(tool: ToolDefinition, limit = 4): ToolDefinition[] {
  const allTools = TOOLS as readonly ToolDefinition[];
  const workflowFamily = getToolWorkflowFamily(tool);
  const hubTool = getToolHub(tool);

  let familyCandidates: ToolDefinition[] = [];

  if (workflowFamily === "format-convert") {
    const formatPair = getFormatPairFromSlug(tool.slug);

    if (formatPair) {
      const sourcePrefix = `${formatPair.from.toLowerCase()}-to-`;
      const targetSuffix = `-to-${formatPair.to.toLowerCase()}`;
      const sameSource = allTools.filter((candidate) => candidate.slug.startsWith(sourcePrefix));
      const sameTarget = allTools.filter((candidate) => candidate.slug.endsWith(targetSuffix));
      familyCandidates = [...sameSource, ...sameTarget];
    }
  } else if (workflowFamily === "compress") {
    familyCandidates = allTools.filter((candidate) => candidate.slug.startsWith("compress-"));
  } else if (workflowFamily === "resize") {
    familyCandidates = allTools.filter((candidate) => candidate.slug.startsWith("resize-"));
  } else if (workflowFamily === "image-to-pdf") {
    familyCandidates = allTools.filter(
      (candidate) => candidate.slug === "image-to-pdf" || candidate.slug.endsWith("-to-pdf"),
    );
  } else if (workflowFamily === "pdf-to-image") {
    familyCandidates = allTools.filter((candidate) => candidate.slug.startsWith("pdf-to-"));
  } else {
    familyCandidates = allTools.filter(
      (candidate) =>
        getToolWorkflowFamily(candidate) === "format-convert" || candidate.slug === "image-converter",
    );
  }

  const prioritizedRelated = (tool.related ?? []).map((slug) => getTool(slug));

  return uniqueToolsBySlug([...prioritizedRelated, ...familyCandidates])
    .filter((candidate) => candidate.slug !== tool.slug)
    .filter((candidate) => candidate.slug !== hubTool.slug)
    .slice(0, limit);
}

export type ToolWidgetGroup = {
  heading: string;
  description: string;
  tools: ToolDefinition[];
};

export function getToolWidgetGroup(tool: ToolDefinition): ToolWidgetGroup | null {
  const allTools = TOOLS as readonly ToolDefinition[];
  const workflowFamily = getToolWorkflowFamily(tool);

  if (workflowFamily === "format-convert") {
    const formatPair = getFormatPairFromSlug(tool.slug);

    if (!formatPair) {
      return null;
    }

    const sourcePrefix = `${formatPair.from.toLowerCase()}-to-`;
    const widgets = allTools
      .filter((candidate) => candidate.slug.startsWith(sourcePrefix) || candidate.slug === `${formatPair.from.toLowerCase()}-to-pdf`)
      .filter((candidate) => candidate.slug !== tool.slug)
      .slice(0, 4);

    if (widgets.length === 0) {
      return null;
    }

    return {
      heading: `${formatPair.from} conversion widgets`,
      description: `Switch output formats quickly when a portal or app changes accepted file types for ${formatPair.from} sources.`,
      tools: widgets,
    };
  }

  if (workflowFamily === "image-to-pdf") {
    const widgets = allTools
      .filter((candidate) => candidate.slug === "image-to-pdf" || candidate.slug.endsWith("-to-pdf"))
      .filter((candidate) => candidate.slug !== tool.slug)
      .slice(0, 4);

    if (widgets.length === 0) {
      return null;
    }

    return {
      heading: "Image to PDF widgets",
      description: "Jump to format-specific PDF converters when your source image type is fixed by the submission flow.",
      tools: widgets,
    };
  }

  if (workflowFamily === "pdf-to-image") {
    const widgets = allTools
      .filter((candidate) => candidate.slug.startsWith("pdf-to-"))
      .filter((candidate) => candidate.slug !== tool.slug)
      .slice(0, 4);

    if (widgets.length === 0) {
      return null;
    }

    return {
      heading: "PDF to image widgets",
      description: "Pick the output format that best fits readability, compatibility, or file-size constraints.",
      tools: widgets,
    };
  }

  if (workflowFamily === "compress") {
    const widgets = allTools
      .filter((candidate) => candidate.slug.startsWith("compress-"))
      .filter((candidate) => candidate.slug !== tool.slug)
      .slice(0, 4);

    if (widgets.length === 0) {
      return null;
    }

    return {
      heading: "Compression widgets by format",
      description: "Open a format-specific compressor when you need predictable output under strict upload limits.",
      tools: widgets,
    };
  }

  if (workflowFamily === "resize") {
    // Determine context to surface the most relevant sibling resize tools first
    const slug = tool.slug;
    const isSocial =
      slug.includes("instagram") ||
      slug.includes("facebook") ||
      slug.includes("youtube") ||
      slug.includes("whatsapp");
    const isDocument =
      slug.includes("passport") ||
      slug.includes("aadhar") ||
      slug.includes("signature") ||
      slug.includes("200kb") ||
      slug.includes("2x2");
    const isFormat =
      slug === "resize-jpg" ||
      slug === "resize-png" ||
      slug === "resize-webp" ||
      slug === "resize-avif" ||
      slug === "resize-heic";

    let preferredResizeSlugs: ToolDefinition["slug"][];

    if (isSocial) {
      preferredResizeSlugs = [
        "resize-instagram-post",
        "resize-instagram-story",
        "resize-youtube-thumbnail",
        "resize-facebook-post",
        "resize-facebook-cover",
        "resize-whatsapp-dp",
      ];
    } else if (isDocument) {
      preferredResizeSlugs = [
        "resize-passport-photo",
        "resize-aadhar-photo",
        "resize-signature-upload",
        "resize-image-to-200kb",
        "resize-2x2-photo",
      ];
    } else if (isFormat) {
      preferredResizeSlugs = [
        "resize-jpg",
        "resize-png",
        "resize-webp",
        "resize-avif",
        "resize-heic",
      ];
    } else {
      // Default: hub page or product — show most popular presets
      preferredResizeSlugs = [
        "resize-passport-photo",
        "resize-aadhar-photo",
        "resize-signature-upload",
        "resize-image-to-200kb",
        "resize-instagram-post",
        "resize-whatsapp-dp",
      ];
    }

    const preferredResizeTools = preferredResizeSlugs.map((slug) => getTool(slug));
    const allResizeTools = allTools.filter((candidate) => candidate.slug.startsWith("resize-"));
    const widgets = uniqueToolsBySlug([...preferredResizeTools, ...allResizeTools])
      .filter((candidate) => candidate.slug !== tool.slug)
      .slice(0, 4);

    if (widgets.length === 0) {
      return null;
    }

    const heading = isSocial
      ? "Resize widgets for social platforms"
      : isDocument
        ? "Resize widgets for document submissions"
        : isFormat
          ? "Resize widgets by format"
          : "Resize widgets for common intents";

    const description = isSocial
      ? "Switch between Instagram, YouTube, Facebook, and WhatsApp size presets in one step."
      : isDocument
        ? "Move between passport, Aadhaar, signature, and 200KB presets for form submissions."
        : isFormat
          ? "Resize the same image in a different format without rebuilding settings."
          : "Move between passport, Aadhaar, signature, and social presets without rebuilding settings from scratch.";

    return {
      heading,
      description,
      tools: widgets,
    };
  }

  const universalWidgets = allTools
    .filter((candidate) =>
      [
        "heic-to-jpg",
        "jpg-to-png",
        "png-to-webp",
        "webp-to-jpg",
      ].includes(candidate.slug),
    )
    .filter((candidate) => candidate.slug !== tool.slug)
    .slice(0, 4);

  if (universalWidgets.length === 0) {
    return null;
  }

  return {
    heading: "Popular conversion widgets",
    description: "Use quick conversion shortcuts for the most common compatibility requests.",
    tools: universalWidgets,
  };
}

function getFormatPairFromSlug(slug: string): { from: string; to: string } | null {
  const match = slug.match(/^([a-z0-9]+)-to-([a-z0-9]+)$/);
  if (!match) {
    return null;
  }

  return {
    from: match[1].toUpperCase(),
    to: match[2].toUpperCase(),
  };
}

export function getToolFeatureList(tool: ToolDefinition): string[] {
  const workflowFamily = getToolWorkflowFamily(tool);
  const formatPair = getFormatPairFromSlug(tool.slug);
  const shared = [
    "Private browser-based processing",
    "Works on Android, iPhone, and desktop browsers",
    "No sign-in or app installation required",
  ];

  if (workflowFamily === "universal-convert") {
    return [
      "Convert JPG, PNG, WebP, AVIF, and HEIC/HEIF in one workflow",
      "Select output extension and export instantly",
      ...shared,
    ];
  }

  if (workflowFamily === "format-convert") {
    return [
      formatPair
        ? `Convert ${formatPair.from} to ${formatPair.to} directly in browser`
        : "Convert between common image formats",
      "Adjust quality for size and readability balance",
      ...shared,
    ];
  }

  if (workflowFamily === "image-to-pdf") {
    return [
      "Merge multiple images into one PDF",
      "Reorder pages and control layout before export",
      ...shared,
    ];
  }

  if (workflowFamily === "pdf-to-image") {
    return [
      "Extract PDF pages as JPG, PNG, WebP, or AVIF",
      "Download individual pages or full batch output",
      ...shared,
    ];
  }

  if (workflowFamily === "compress") {
    return [
      "Reduce file size for upload limits",
      "Tune compression settings with preview validation",
      ...shared,
    ];
  }

  return [
    "Resize by preset or custom dimensions",
    "Support exact upload requirements for forms and profiles",
    ...shared,
  ];
}

function withHowToStepIds(
  tool: ToolDefinition,
  steps: Array<Pick<ToolHowToStep, "name" | "text">>,
): ToolHowToStep[] {
  return steps.map((step, index) => ({
    id: `${tool.slug}-step-${index + 1}`,
    name: step.name,
    text: step.text,
  }));
}

export function getToolHowTo(tool: ToolDefinition): ToolHowTo {
  if (tool.howTo) {
    return {
      name: tool.howTo.name,
      description: tool.howTo.description,
      steps: withHowToStepIds(tool, tool.howTo.steps),
    };
  }

  const toolName = normalizeToolNameForFaq(tool.title);
  const workflowFamily = getToolWorkflowFamily(tool);

  if (workflowFamily === "universal-convert") {
    return {
      name: `How to use ${toolName}`,
      description:
        "Convert between common image formats in three quick steps without uploading files to a server.",
      steps: withHowToStepIds(tool, [
        {
          name: "Upload your source images",
          text: "Select one or more images from your device. The converter supports common formats including JPG, PNG, WebP, AVIF, and HEIC.",
        },
        {
          name: "Choose output format and settings",
          text: "Pick the format you want for download and adjust quality or size preferences if needed.",
        },
        {
          name: "Convert and download",
          text: "Run conversion, review the output preview, and download your final files instantly.",
        },
      ]),
    };
  }

  if (workflowFamily === "format-convert") {
    return {
      name: `How to use ${toolName}`,
      description:
        "Convert files to your target image format in a quick browser workflow designed for mobile and desktop.",
      steps: withHowToStepIds(tool, [
        {
          name: "Upload source files",
          text: `Select the image files you want to convert with ${toolName}.`,
        },
        {
          name: "Set output preferences",
          text: "Choose output quality or sizing options to balance clarity and file size.",
        },
        {
          name: "Export converted images",
          text: "Start conversion and download each result once processing is complete.",
        },
      ]),
    };
  }

  if (workflowFamily === "image-to-pdf") {
    return {
      name: `How to use ${toolName}`,
      description:
        "Combine your images into a clean PDF in a predictable flow suitable for uploads and document sharing.",
      steps: withHowToStepIds(tool, [
        {
          name: "Add your images",
          text: "Upload one or multiple images from your device in the required order.",
        },
        {
          name: "Set page layout",
          text: "Adjust page size, orientation, and fit settings before generating the file.",
        },
        {
          name: "Generate and download PDF",
          text: "Create the final PDF, review readability, and download it for submission.",
        },
      ]),
    };
  }

  if (workflowFamily === "pdf-to-image") {
    return {
      name: `How to use ${toolName}`,
      description:
        "Extract PDF pages as image files with consistent quality settings for easy sharing and reuse.",
      steps: withHowToStepIds(tool, [
        {
          name: "Upload your PDF",
          text: "Select the PDF file you want to convert to image pages.",
        },
        {
          name: "Choose output format",
          text: "Pick JPG, PNG, WebP, or AVIF and set quality options as needed.",
        },
        {
          name: "Convert pages and download",
          text: "Export pages, then download them individually or in one batch.",
        },
      ]),
    };
  }

  if (workflowFamily === "compress") {
    return {
      name: `How to use ${toolName}`,
      description:
        "Reduce file size while preserving practical readability by compressing in controlled steps.",
      steps: withHowToStepIds(tool, [
        {
          name: "Upload your image",
          text: "Select the file you want to compress from your device.",
        },
        {
          name: "Adjust compression settings",
          text: "Tune quality and target size until the preview meets your requirement.",
        },
        {
          name: "Download compressed output",
          text: "Export the optimized image and verify size and clarity before upload.",
        },
      ]),
    };
  }

  return {
    name: `How to use ${toolName}`,
    description:
      "Resize images with preset or custom dimensions to meet exact upload requirements.",
    steps: withHowToStepIds(tool, [
      {
        name: "Upload your image",
        text: "Select the image you want to resize from your device.",
      },
      {
        name: "Choose size settings",
        text: "Pick a preset or enter custom dimensions and optional size target.",
      },
      {
        name: "Export resized image",
        text: "Apply resizing, then download the result and confirm dimensions and file size.",
      },
    ]),
  };
}
