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
        description="Convert each PDF page to PNG in your browser with no upload. Download page-by-page or all at once."
        defaultOutputFormat="png"
      />
    </ToolPageShell>
  );
}
