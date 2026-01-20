export declare const SCHEMA_VERSION = "0.1";
export type NodeType = "Frame" | "Text" | "Image" | "Rect" | "Group" | "Component" | "Instance";
export type LayoutMode = "flex" | "grid" | "absolute";
export type SizeMode = "hug" | "fill" | "fixed";
export interface Size {
    width: number | SizeMode;
    height: number | SizeMode;
}
export interface FlexLayout {
    direction: "row" | "column";
    gap: number;
    align: "start" | "center" | "end" | "stretch";
    justify: "start" | "center" | "end" | "space-between" | "space-around";
    padding: {
        top: number;
        right: number;
        bottom: number;
        left: number;
    };
}
export interface Layout {
    mode: LayoutMode;
    flex?: FlexLayout;
    size: Size;
    position?: {
        x: number;
        y: number;
    };
}
export interface Style {
    background?: {
        type: "solid" | "image";
        value: string;
    };
    border?: {
        width: number;
        color: string;
        style: "solid" | "dashed";
    };
    radius?: number;
    shadow?: {
        x: number;
        y: number;
        blur: number;
        color: string;
    };
    opacity?: number;
    fontSize?: number;
    fontWeight?: number;
    lineHeight?: number;
    letterSpacing?: number;
    color?: string;
    textAlign?: "left" | "center" | "right";
}
export interface Content {
    text?: string;
    image?: string;
}
export interface Node {
    id: string;
    type: NodeType;
    name: string;
    children: string[];
    layout: Layout;
    style: Style;
    content?: Content;
    variants?: Record<string, any>;
}
export interface Asset {
    id: string;
    type: "image" | "svg";
    url: string;
    width: number;
    height: number;
    format?: "png" | "jpg" | "svg";
}
export interface Page {
    id: string;
    name: string;
    route: string;
}
export type InteractionTrigger = "onClick" | "onHover" | "onScroll";
export interface NavigateAction {
    type: "navigate";
    toRoute: string;
}
export interface OpenOverlayAction {
    type: "openOverlay";
    overlayNodeId: string;
}
export interface CloseOverlayAction {
    type: "closeOverlay";
}
export interface ScrollToAction {
    type: "scrollTo";
    targetNodeId: string;
}
export type InteractionAction = NavigateAction | OpenOverlayAction | CloseOverlayAction | ScrollToAction;
export interface Interaction {
    id: string;
    trigger: InteractionTrigger;
    sourceNodeId: string;
    action: InteractionAction;
}
export interface Breakpoint {
    name: string;
    minWidth: number;
    maxWidth?: number;
}
export interface ProjectSnapshot {
    schemaVersion: string;
    id: string;
    name: string;
    pages: Page[];
    rootNodesByPage: Record<string, string>;
    nodes: Record<string, Node>;
    assets: Record<string, Asset>;
    interactions: Interaction[];
    breakpoints: Breakpoint[];
    createdAt: string;
}
export interface Project {
    id: string;
    name: string;
    slug: string;
    createdAt: string;
    updatedAt: string;
    publishedAt?: string;
    publishedSlug?: string;
}
