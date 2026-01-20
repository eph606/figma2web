"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Compiler = void 0;
class Compiler {
    constructor() {
        this.warnings = [];
    }
    compile(snapshot, options = {}) {
        this.warnings = [];
        const compiledNodes = {};
        const cssVariables = {};
        // Generate CSS variables for breakpoints
        snapshot.breakpoints.forEach((bp, index) => {
            cssVariables[`--bp-${bp.name}`] = `${bp.minWidth}px`;
        });
        // Compile each node
        Object.entries(snapshot.nodes).forEach(([nodeId, node]) => {
            compiledNodes[nodeId] = this.compileNode(node, snapshot);
        });
        return {
            original: snapshot,
            nodes: compiledNodes,
            cssVariables,
            warnings: this.warnings
        };
    }
    compileNode(node, snapshot) {
        const cssClasses = [];
        const inlineStyles = {};
        // Compile layout
        const computedLayout = this.compileLayout(node.layout);
        // Compile styles
        this.compileStyles(node.style, inlineStyles, cssClasses);
        // Add base classes
        cssClasses.push(`node-${node.type.toLowerCase()}`);
        return {
            ...node,
            cssClasses,
            inlineStyles,
            computedLayout
        };
    }
    compileLayout(layout) {
        const result = {
            isAbsolute: layout.mode === "absolute",
            flexProps: {},
            gridProps: {}
        };
        if (layout.mode === "flex" && layout.flex) {
            const flex = layout.flex;
            result.flexProps = {
                display: "flex",
                flexDirection: flex.direction,
                gap: `${flex.gap}px`,
                alignItems: this.mapAlignToCSS(flex.align),
                justifyContent: this.mapJustifyToCSS(flex.justify),
                padding: `${flex.padding.top}px ${flex.padding.right}px ${flex.padding.bottom}px ${flex.padding.left}px`
            };
        }
        // Handle size constraints
        if (typeof layout.size.width === "number") {
            result.flexProps.width = `${layout.size.width}px`;
        }
        else if (layout.size.width === "fill") {
            result.flexProps.width = "100%";
        }
        if (typeof layout.size.height === "number") {
            result.flexProps.height = `${layout.size.height}px`;
        }
        else if (layout.size.height === "fill") {
            result.flexProps.height = "100%";
        }
        return result;
    }
    compileStyles(style, inlineStyles, cssClasses) {
        if (style.background) {
            if (style.background.type === "solid") {
                inlineStyles.backgroundColor = style.background.value;
            }
        }
        if (style.border) {
            inlineStyles.border = `${style.border.width}px ${style.border.style} ${style.border.color}`;
        }
        if (style.radius) {
            inlineStyles.borderRadius = `${style.radius}px`;
        }
        if (style.shadow) {
            const s = style.shadow;
            inlineStyles.boxShadow = `${s.x}px ${s.y}px ${s.blur}px ${s.color}`;
        }
        if (style.opacity !== undefined) {
            inlineStyles.opacity = style.opacity.toString();
        }
        // Text styles
        if (style.fontSize) {
            inlineStyles.fontSize = `${style.fontSize}px`;
        }
        if (style.fontWeight) {
            inlineStyles.fontWeight = style.fontWeight.toString();
        }
        if (style.lineHeight) {
            inlineStyles.lineHeight = style.lineHeight.toString();
        }
        if (style.letterSpacing) {
            inlineStyles.letterSpacing = `${style.letterSpacing}px`;
        }
        if (style.color) {
            inlineStyles.color = style.color;
        }
        if (style.textAlign) {
            inlineStyles.textAlign = style.textAlign;
        }
    }
    mapAlignToCSS(align) {
        const map = {
            start: "flex-start",
            center: "center",
            end: "flex-end",
            stretch: "stretch"
        };
        return map[align] || "flex-start";
    }
    mapJustifyToCSS(justify) {
        const map = {
            start: "flex-start",
            center: "center",
            end: "flex-end",
            "space-between": "space-between",
            "space-around": "space-around"
        };
        return map[justify] || "flex-start";
    }
    addWarning(message) {
        this.warnings.push(message);
    }
}
exports.Compiler = Compiler;
