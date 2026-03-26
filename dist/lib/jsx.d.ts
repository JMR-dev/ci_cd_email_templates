export type StyleValue = string | Record<string, string | number | null | undefined>;
export type Child = HtmlNode | string | number | boolean | null | undefined | Child[];
export type Props = Record<string, unknown> & {
    children?: Child[];
    style?: StyleValue;
};
export type Component<P = Record<string, unknown>> = (props: P & {
    children?: Child[];
}) => Child;
export interface HtmlElement {
    type: string;
    props: Props;
    children: Child[];
}
export declare const Fragment: unique symbol;
type NodeType = string | typeof Fragment | Component;
export type HtmlNode = HtmlElement;
export declare function h(type: NodeType, props: Props | null, ...children: Child[]): Child;
export declare function renderEmail(node: Child): string;
declare global {
    namespace JSX {
        type Element = Child;
        interface IntrinsicElements {
            [elementName: string]: Record<string, unknown>;
        }
    }
}
export {};
