import type { Metadata } from "next";
import { ToolPageShell } from "@/components/ToolPageShell";
import { getH1FromMetadataTitle } from "@/lib/metadataTitle";
import { generateToolMetadata, getTool } from "@/lib/seo";
import { PdfToImageClient } from "@/app/pdf-to-image/PdfToImageClient";

const tool = getTool("pdf-to-avif");

export const metadata: Metadata = generateToolMetadata(tool);
const alignedTitle = getH1FromMetadataTitle(metadata, "PDF to AVIF Converter");

export default function PdfToAvifPage() {
  return (
    <ToolPageShell tool={tool} showFaq>
      <PdfToImageClient
        title={alignedTitle}
        description="Convert each PDF page to AVIF in your browser with no upload. Download page-by-page or all at once."
        defaultOutputFormat="avif"
      />
    </ToolPageShell>
  );
}
