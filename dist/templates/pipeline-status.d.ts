export interface PipelineStatusTemplateProps {
    appName?: string;
    bannerLabel: string;
    heading: string;
    summary: string;
    details: string;
    accentColor: string;
    accentTint: string;
}
export declare function PipelineStatusTemplate({ appName, bannerLabel, heading, summary, details, accentColor, accentTint }: PipelineStatusTemplateProps): import("../lib/jsx.js").Child;
export declare function renderPipelineStatusTemplate(props: PipelineStatusTemplateProps): string;
