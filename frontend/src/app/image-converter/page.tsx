import { FormatConvertClient } from "@/components/FormatConvertClient";
import { ToolPageShell } from "@/components/ToolPageShell";
import { getH1FromMetadataTitle } from "@/lib/metadataTitle";
import { generateToolMetadata, getTool } from "@/lib/seo";
import { FORMAT_TOOL_PAGE_CONFIGS } from "@/lib/toolPageConfigs";

const tool = getTool("image-converter");
const config = FORMAT_TOOL_PAGE_CONFIGS["image-converter"];

export const metadata = generateToolMetadata(tool);

const alignedTitle = getH1FromMetadataTitle(metadata, config.title ?? tool.title);

export default function Page() {
	return (
		<ToolPageShell tool={tool} showFaq>
			<FormatConvertClient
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
