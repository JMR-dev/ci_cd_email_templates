import { APP_NAME_PLACEHOLDER } from "../constants.js";
import { h, renderEmail } from "../lib/jsx.js";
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
const badgeStyle = (accentColor, accentTint) => ({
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
const panelStyle = (accentColor) => ({
    marginTop: "28px",
    border: `1px solid ${accentColor}`,
    borderRadius: "12px",
    overflow: "hidden"
});
const panelHeaderStyle = (accentColor) => ({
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
function PreviewText({ text }) {
    return (h("div", { style: {
            display: "none",
            overflow: "hidden",
            lineHeight: 1,
            opacity: 0,
            maxHeight: 0,
            maxWidth: 0,
            msoHide: "all"
        } }, text));
}
export function PipelineStatusTemplate({ appName = APP_NAME_PLACEHOLDER, bannerLabel, heading, summary, details, accentColor, accentTint }) {
    const resolvedAppName = appName.trim() || APP_NAME_PLACEHOLDER;
    const previewText = `${resolvedAppName} ${summary}`;
    return (h("html", { lang: "en" },
        h("head", null,
            h("meta", { charset: "utf-8" }),
            h("meta", { name: "viewport", content: "width=device-width, initial-scale=1.0" }),
            h("title", null, heading)),
        h("body", { style: bodyStyle },
            h(PreviewText, { text: previewText }),
            h("table", { role: "presentation", width: "100%", cellpadding: "0", cellspacing: "0", style: shellStyle },
                h("tr", null,
                    h("td", { align: "center" },
                        h("table", { role: "presentation", width: "100%", cellpadding: "0", cellspacing: "0", style: cardStyle },
                            h("tr", null,
                                h("td", { style: contentStyle },
                                    h("span", { style: badgeStyle(accentColor, accentTint) }, bannerLabel),
                                    h("h1", { style: headingStyle }, heading),
                                    h("p", { style: copyStyle },
                                        "The CI/CD pipeline for ",
                                        h("strong", null, resolvedAppName),
                                        " ",
                                        summary),
                                    h("p", { style: copyStyle }, details),
                                    h("table", { role: "presentation", width: "100%", cellpadding: "0", cellspacing: "0", style: panelStyle(accentColor) },
                                        h("tr", null,
                                            h("td", { style: panelHeaderStyle(accentColor) }, "Pipeline Summary")),
                                        h("tr", null,
                                            h("td", { style: panelBodyStyle },
                                                h("table", { role: "presentation", width: "100%", cellpadding: "0", cellspacing: "0" },
                                                    h("tr", null,
                                                        h("td", { style: labelStyle }, "Application"),
                                                        h("td", { style: valueStyle },
                                                            h("strong", null, resolvedAppName))),
                                                    h("tr", null,
                                                        h("td", { style: labelStyle }, "Status"),
                                                        h("td", { style: valueStyle }, bannerLabel)))))))),
                            h("tr", null,
                                h("td", { style: footerStyle }, "This message was generated from the CI/CD notification template package.")))))))));
}
export function renderPipelineStatusTemplate(props) {
    return renderEmail(h(PipelineStatusTemplate, { ...props }));
}
