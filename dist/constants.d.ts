export declare const APP_NAME_PLACEHOLDER = "{{APP_NAME}}";
export declare const DEFAULT_OUTPUT_DIR = "build/html";
export declare const TEMPLATE_FILE_NAMES: {
    readonly success: "pipeline-success.html";
    readonly failure: "pipeline-failure.html";
};
export type TemplateName = keyof typeof TEMPLATE_FILE_NAMES;
