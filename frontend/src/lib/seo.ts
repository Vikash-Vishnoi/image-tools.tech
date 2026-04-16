/**
 * @/lib/seo — public re-export barrel.
 *
 * The 105 KB monolith has been split into focused modules:
 *   seo/types.ts     — shared TypeScript types
 *   seo/toolData.ts  — FAQ/HowTo data constants, TOOLS array, getTool
 *   seo/toolUtils.ts — compute functions (getToolFaqs, getToolHub, etc.)
 *   seo/metadata.ts  — generateToolMetadata, getOgSvgPath
 *
 * This barrel preserves all existing `import { x } from "@/lib/seo"` call-sites
 * with zero changes required in consumers.
 */

// ── Types ────────────────────────────────────────────────────────────────────
export type {
  FaqItem,
  ToolDefinition,
  ToolHowTo,
  ToolHowToStep,
  ToolHowToTemplate,
  ToolHowToTemplateStep,
} from "@/lib/seo/types";

// ── Data ─────────────────────────────────────────────────────────────────────
export { TOOLS, getTool } from "@/lib/seo/toolData";

// ── Utilities ─────────────────────────────────────────────────────────────────
export type { ToolWidgetGroup } from "@/lib/seo/toolUtils";
export {
  getToolFaqs,
  getToolHub,
  getToolSiblingRoutes,
  getToolWidgetGroup,
  getToolFeatureList,
  getToolHowTo,
} from "@/lib/seo/toolUtils";

// ── Metadata ──────────────────────────────────────────────────────────────────
export { getOgSvgPath, generateToolMetadata } from "@/lib/seo/metadata";
