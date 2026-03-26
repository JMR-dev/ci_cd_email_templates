import { APP_NAME_PLACEHOLDER } from "../constants.js";
import { Fragment, h, renderEmail } from "../lib/jsx.js";

export interface PipelineStatusTemplateProps {
  appName?: string;
  bannerLabel: string;
  heading: string;
  summary: string;
  details: string;
  accentColor: string;
  accentTint: string;
}

const bodyStyle = {
  margin: 0,
  padding: 0,
  backgroundColor: "#f3f4f6",
  fontFamily: "Arial, 'Helvetica Neue', Helvetica, sans-serif",
  color: "#111827"
};

const shellStyle = {
  width: "100%",
  backgroundColor: "#f3f4f6",
  padding: "32px 16px"
};

const cardStyle = {
  width: "100%",
  maxWidth: "640px",
  backgroundColor: "#ffffff",
  borderCollapse: "collapse",
  border: "1px solid #e5e7eb"
};

const contentStyle = {
  padding: "32px"
};

const badgeStyle = (accentColor: string, accentTint: string) => ({
  display: "inline-block",
  padding: "8px 12px",
  borderRadius: "999px",
  backgroundColor: accentTint,
  color: accentColor,
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase"
});

const headingStyle = {
  margin: "20px 0 12px",
  fontSize: "28px",
  lineHeight: 1.25,
  color: "#111827"
};

const copyStyle = {
  margin: "0 0 16px",
  fontSize: "16px",
  lineHeight: 1.65,
  color: "#374151"
};

const panelStyle = (accentColor: string) => ({
  marginTop: "28px",
  border: `1px solid ${accentColor}`,
  borderRadius: "12px",
  overflow: "hidden"
});

const panelHeaderStyle = (accentColor: string) => ({
  padding: "14px 18px",
  backgroundColor: accentColor,
  color: "#ffffff",
  fontSize: "14px",
  fontWeight: 700,
  letterSpacing: "0.05em",
  textTransform: "uppercase"
});

const panelBodyStyle = {
  padding: "18px",
  backgroundColor: "#ffffff"
};

const labelStyle = {
  width: "140px",
  padding: "0 0 12px",
  fontSize: "13px",
  lineHeight: 1.5,
  color: "#6b7280",
  verticalAlign: "top"
};

const valueStyle = {
  padding: "0 0 12px",
  fontSize: "15px",
  lineHeight: 1.6,
  color: "#111827",
  verticalAlign: "top"
};

const footerStyle = {
  padding: "20px 32px 32px",
  fontSize: "13px",
  lineHeight: 1.6,
  color: "#6b7280"
};

function PreviewText({ text }: { text: string }) {
  return (
    <div
      style={{
        display: "none",
        overflow: "hidden",
        lineHeight: 1,
        opacity: 0,
        maxHeight: 0,
        maxWidth: 0,
        msoHide: "all"
      }}
    >
      {text}
    </div>
  );
}

export function PipelineStatusTemplate({
  appName = APP_NAME_PLACEHOLDER,
  bannerLabel,
  heading,
  summary,
  details,
  accentColor,
  accentTint
}: PipelineStatusTemplateProps) {
  const resolvedAppName = appName.trim() || APP_NAME_PLACEHOLDER;
  const previewText = `${resolvedAppName} ${summary}`;

  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{heading}</title>
      </head>
      <body style={bodyStyle}>
        <PreviewText text={previewText} />
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style={shellStyle}>
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style={cardStyle}>
                <tr>
                  <td style={contentStyle}>
                    <span style={badgeStyle(accentColor, accentTint)}>{bannerLabel}</span>
                    <h1 style={headingStyle}>{heading}</h1>
                    <p style={copyStyle}>
                      The CI/CD pipeline for <strong>{resolvedAppName}</strong> {summary}
                    </p>
                    <p style={copyStyle}>{details}</p>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style={panelStyle(accentColor)}>
                      <tr>
                        <td style={panelHeaderStyle(accentColor)}>Pipeline Summary</td>
                      </tr>
                      <tr>
                        <td style={panelBodyStyle}>
                          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                            <tr>
                              <td style={labelStyle}>Application</td>
                              <td style={valueStyle}>
                                <strong>{resolvedAppName}</strong>
                              </td>
                            </tr>
                            <tr>
                              <td style={labelStyle}>Status</td>
                              <td style={valueStyle}>{bannerLabel}</td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style={footerStyle}>
                    This message was generated from the CI/CD notification template package.
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  );
}

export function renderPipelineStatusTemplate(props: PipelineStatusTemplateProps): string {
  return renderEmail(<PipelineStatusTemplate {...props} />);
}
