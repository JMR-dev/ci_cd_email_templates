import { APP_NAME_PLACEHOLDER } from "../constants.js";
import { renderPipelineStatusTemplate } from "./pipeline-status.js";

export interface FailureTemplateOptions {
  appName?: string;
}

export async function renderFailureTemplate({
  appName = APP_NAME_PLACEHOLDER
}: FailureTemplateOptions = {}): Promise<string> {
  return renderPipelineStatusTemplate({
    appName,
    bannerLabel: "Failure",
    heading: "Pipeline failed before completion",
    summary: "failed before it could complete.",
    details:
      "Review the job logs, identify the failing stage, and rerun the pipeline after the issue has been corrected.",
    accentColor: "#b91c1c",
    accentTint: "#fee2e2"
  });
}
