export type StyleValue =
  | string
  | Record<string, string | number | null | undefined>;

export type Child =
  | HtmlNode
  | string
  | number
  | boolean
  | null
  | undefined
  | Child[];

export type Props = Record<string, unknown> & {
  children?: Child[];
  style?: StyleValue;
};

export type Component<P = Record<string, unknown>> = (
  props: P & { children?: Child[] }
) => Child;

export interface HtmlElement {
  type: string;
  props: Props;
  children: Child[];
}

export const Fragment = Symbol.for("email-template.fragment");

type NodeType = string | typeof Fragment | Component;

const VOID_ELEMENTS = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
]);

export type HtmlNode = HtmlElement;

export function h(type: NodeType, props: Props | null, ...children: Child[]): Child {
  const normalizedProps = props ?? {};

  if (type === Fragment) {
    return children;
  }

  if (typeof type === "function") {
    return type({
      ...normalizedProps,
      children
    });
  }

  return {
    type,
    props: normalizedProps,
    children
  };
}

export function renderEmail(node: Child): string {
  return minifyHtml(`<!DOCTYPE html>${renderNode(node)}`);
}

function renderNode(node: Child): string {
  if (node === null || node === undefined || typeof node === "boolean") {
    return "";
  }

  if (Array.isArray(node)) {
    return node.map((child) => renderNode(child)).join("");
  }

  if (typeof node === "string" || typeof node === "number") {
    return escapeHtml(String(node));
  }

  const attributes = renderAttributes(node.props);

  if (VOID_ELEMENTS.has(node.type)) {
    return `<${node.type}${attributes}>`;
  }

  const content = node.children.map((child) => renderNode(child)).join("");
  return `<${node.type}${attributes}>${content}</${node.type}>`;
}

function renderAttributes(props: Props): string {
  return Object.entries(props)
    .filter(([key, value]) => key !== "children" && value !== null && value !== undefined && value !== false)
    .map(([key, value]) => {
      const attrName = key === "className" ? "class" : key;

      if (value === true) {
        return ` ${attrName}`;
      }

      if (attrName === "style") {
        return ` style="${escapeAttribute(serializeStyle(value as StyleValue))}"`;
      }

      return ` ${attrName}="${escapeAttribute(String(value))}"`;
    })
    .join("");
}

function serializeStyle(style: StyleValue): string {
  if (typeof style === "string") {
    return style.trim();
  }

  return Object.entries(style)
    .filter(([, value]) => value !== null && value !== undefined)
    .map(([key, value]) => `${toKebabCase(key)}:${String(value)}`)
    .join(";");
}

function toKebabCase(value: string): string {
  return value.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeAttribute(value: string): string {
  return escapeHtml(value).replaceAll("\"", "&quot;");
}

function minifyHtml(html: string): string {
  return html
    .replace(/>\s+</g, "><")
    .replace(/\s{2,}/g, " ")
    .trim();
}

declare global {
  namespace JSX {
    type Element = Child;

    interface IntrinsicElements {
      [elementName: string]: Record<string, unknown>;
    }
  }
}
