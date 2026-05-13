import type { Metadata } from "next";
import { ToolPageShell } from "@/components/ToolPageShell";
import { getH1FromMetadataTitle } from "@/lib/metadataTitle";
import { generateToolMetadata, getTool } from "@/lib/seo";
import { PdfToImageClient } from "@/app/pdf-to-image/PdfToImageClient";

const tool = getTool("pdf-to-png");

export const metadata: Metadata = generateToolMetadata(tool);
const alignedTitle = getH1FromMetadataTitle(metadata, "PDF to PNG Converter");

export default function PdfToPngPage() {
  return (
    <ToolPageShell tool={tool} showFaq>
      <PdfToImageClient
        title={alignedTitle}
        description="Prepare PDF pages for backend conversion to PNG."
        defaultOutputFormat="png"
      />
    </ToolPageShell>
  );
}
