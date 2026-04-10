import type { Metadata } from "next";
import type { ReactElement } from "react";
import { DeferredFormatConvertClient } from "@/components/DeferredFormatConvertClient";
import { ToolPageShell } from "@/components/ToolPageShell";
import { getH1FromMetadataTitle } from "@/lib/metadataTitle";
import { generateToolMetadata, getTool } from "@/lib/seo";
import {
  FORMAT_TOOL_PAGE_CONFIGS,
  type FormatToolPageConfig,
  type FormatToolPageSlug,
} from "@/lib/toolPageConfigs";

export function createFormatToolPage(slug: FormatToolPageSlug): {
  metadata: Metadata;
  Page: () => ReactElement;
} {
  const tool = getTool(slug);
  const config: FormatToolPageConfig = FORMAT_TOOL_PAGE_CONFIGS[slug];

  const metadata = generateToolMetadata(tool);
  const alignedTitle = getH1FromMetadataTitle(metadata, config.title ?? tool.title);

  function Page() {
    return (
      <ToolPageShell tool={tool} showFaq>
        <DeferredFormatConvertClient
          from={config.from}
          to={config.to}
          title={alignedTitle}
          description={config.description ?? tool.description}
          inputLabel={config.inputLabel}
          allowOutputSourceFormat={config.allowOutputSourceFormat}
        />
      </ToolPageShell>
    );
  }

  return { metadata, Page };
}