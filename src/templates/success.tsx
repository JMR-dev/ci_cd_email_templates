import { APP_NAME_PLACEHOLDER } from "../constants.js";
import { renderPipelineStatusTemplate } from "./pipeline-status.js";

export interface SuccessTemplateOptions {
  appName?: string;
}

export async function renderSuccessTemplate({
  appName = APP_NAME_PLACEHOLDER
}: SuccessTemplateOptions = {}): Promise<string> {
  return renderPipelineStatusTemplate({
    appName,
    bannerLabel: "Success",
    heading: "Pipeline completed successfully",
    summary: "completed successfully and is ready for the next step.",
    details:
      "No blocking failures were detected during this run. Continue with the normal rollout, deployment, or stakeholder notification flow.",
    accentColor: "#15803d",
    accentTint: "#dcfce7"
  });
}
