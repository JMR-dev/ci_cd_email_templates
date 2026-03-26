export { APP_NAME_PLACEHOLDER, DEFAULT_OUTPUT_DIR, TEMPLATE_FILE_NAMES } from "./constants.js";
export type { TemplateName } from "./constants.js";
export type { FailureTemplateOptions } from "./templates/failure.js";
export type { SuccessTemplateOptions } from "./templates/success.js";
export { renderFailureTemplate } from "./templates/failure.js";
export { renderSuccessTemplate } from "./templates/success.js";
export interface RenderAllTemplatesOptions {
    appName?: string;
}
export interface RenderedTemplates {
    success: string;
    failure: string;
}
export declare function renderAllTemplates({ appName }?: RenderAllTemplatesOptions): RenderedTemplates;
