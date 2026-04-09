import type { Metadata } from "next";
import { ToolPageShell } from "@/components/ToolPageShell";
import { getH1FromMetadataTitle } from "@/lib/metadataTitle";
import { generateToolMetadata, getTool } from "@/lib/seo";
import { PdfToImageClient } from "./PdfToImageClient";

const tool = getTool("pdf-to-image");

export const metadata: Metadata = generateToolMetadata(tool);
const alignedTitle = getH1FromMetadataTitle(metadata, tool.title);

export default function PdfToImagePage() {
  return (
    <ToolPageShell tool={tool} showFaq>
      <PdfToImageClient title={alignedTitle} />
    </ToolPageShell>
  );
}
