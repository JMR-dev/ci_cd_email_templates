export const APP_NAME_PLACEHOLDER = "{{APP_NAME}}";
export const DEFAULT_OUTPUT_DIR = "build/html";

export const TEMPLATE_FILE_NAMES = {
  success: "pipeline-success.html",
  failure: "pipeline-failure.html"
} as const;

export type TemplateName = keyof typeof TEMPLATE_FILE_NAMES;
