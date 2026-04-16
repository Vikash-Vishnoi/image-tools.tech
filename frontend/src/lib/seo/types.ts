// All shared SEO types. Imported by toolData, toolUtils, metadata, and external consumers.

export type FaqItem = {
  question: string;
  answer: string;
};

export type ToolDefinition = {
  slug: string;
  path: `/${string}`;
  title: string;
  description: string;
  keywords: string[];
  faqs?: FaqItem[];
  howTo?: ToolHowToTemplate;
  faqHeading?: string;
  related?: Array<ToolDefinition["slug"]>;
};

export type ToolHowToStep = {
  id: string;
  name: string;
  text: string;
};

export type ToolHowTo = {
  name: string;
  description: string;
  steps: ToolHowToStep[];
};

export type ToolHowToTemplateStep = {
  name: string;
  text: string;
};

export type ToolHowToTemplate = {
  name: string;
  description: string;
  steps: ToolHowToTemplateStep[];
};
