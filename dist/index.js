import { APP_NAME_PLACEHOLDER } from "./constants.js";
import { renderFailureTemplate } from "./templates/failure.js";
import { renderSuccessTemplate } from "./templates/success.js";
export { APP_NAME_PLACEHOLDER, DEFAULT_OUTPUT_DIR, TEMPLATE_FILE_NAMES } from "./constants.js";
export { renderFailureTemplate } from "./templates/failure.js";
export { renderSuccessTemplate } from "./templates/success.js";
export function renderAllTemplates({ appName = APP_NAME_PLACEHOLDER } = {}) {
    return {
        success: renderSuccessTemplate({ appName }),
        failure: renderFailureTemplate({ appName })
    };
}
