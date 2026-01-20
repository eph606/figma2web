import { ProjectSnapshot, Node, Layout, Style } from './schema';

export interface CompilerOptions {
  minifyClassNames?: boolean;
  generateResponsive?: boolean;
}

export interface CompiledNode extends Node {
  cssClasses: string[];
  inlineStyles: Record<string, string>;
  computedLayout: {
    isAbsolute: boolean;
    flexProps?: Record<string, string>;
    gridProps?: Record<string, string>;
  };
}

export interface CompiledSnapshot {
  original: ProjectSnapshot;
  nodes: Record<string, CompiledNode>;
  cssVariables: Record<string, string>;
  warnings: string[];
}

export class Compiler {
  private warnings: string[] = [];

  compile(snapshot: ProjectSnapshot, options: CompilerOptions = {}): CompiledSnapshot {
    this.warnings = [];
    
    const compiledNodes: Record<string, CompiledNode> = {};
    const cssVariables: Record<string, string> = {};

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

  private compileNode(node: Node, snapshot: ProjectSnapshot): CompiledNode {
    const cssClasses: string[] = [];
    const inlineStyles: Record<string, string> = {};
    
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

  private compileLayout(layout: Layout) {
    const result = {
      isAbsolute: layout.mode === "absolute",
      flexProps: {} as Record<string, string>,
      gridProps: {} as Record<string, string>
    };

    if (layout.mode === "flex" && layout.flex) {
      const flex = layout.flex;
      
      // Core flexbox properties
      result.flexProps = {
        display: "flex",
        flexDirection: flex.direction,
        alignItems: this.mapAlignToCSS(flex.align),
        justifyContent: this.mapJustifyToCSS(flex.justify)
      };
      
      // Gap (modern browsers)
      if (flex.gap > 0) {
        result.flexProps.gap = `${flex.gap}px`;
      }
      
      // Padding
      if (flex.padding.top || flex.padding.right || flex.padding.bottom || flex.padding.left) {
        result.flexProps.padding = `${flex.padding.top}px ${flex.padding.right}px ${flex.padding.bottom}px ${flex.padding.left}px`;
      }
      
    } else if (layout.mode === "absolute") {
      // Absolute positioning
      result.flexProps = {
        position: "absolute"
      };
      
      if (layout.position) {
        result.flexProps.left = `${layout.position.x}px`;
        result.flexProps.top = `${layout.position.y}px`;
      }
    }

    // Handle sizing more accurately
    this.applySizing(layout.size, result.flexProps);

    return result;
  }

  private applySizing(size: any, styles: Record<string, string>) {
    // Width handling
    if (typeof size.width === "number") {
      styles.width = `${size.width}px`;
      styles.flexShrink = "0"; // Prevent shrinking
    } else if (size.width === "fill") {
      styles.width = "100%";
      styles.flexGrow = "1";
    } else if (size.width === "hug") {
      styles.width = "fit-content";
      styles.flexShrink = "0";
    }

    // Height handling
    if (typeof size.height === "number") {
      styles.height = `${size.height}px`;
      styles.flexShrink = "0";
    } else if (size.height === "fill") {
      styles.height = "100%";
      styles.flexGrow = "1";
    } else if (size.height === "hug") {
      styles.height = "fit-content";
    }

    // Minimum dimensions to ensure visibility
    if (!styles.width && !styles.minWidth) {
      styles.minWidth = "0";
    }
    if (!styles.height && !styles.minHeight) {
      styles.minHeight = "0";
    }
  }

  private compileStyles(style: Style, inlineStyles: Record<string, string>, cssClasses: string[]) {
    if (style.background) {
      if (style.background.type === "solid") {
        inlineStyles.backgroundColor = style.background.value;
      } else if (style.background.type === "image") {
        inlineStyles.backgroundImage = `url(${style.background.value})`;
        inlineStyles.backgroundSize = "cover";
        inlineStyles.backgroundPosition = "center";
        inlineStyles.backgroundRepeat = "no-repeat";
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

    if (style.opacity !== undefined && style.opacity !== 1) {
      inlineStyles.opacity = style.opacity.toString();
    }

    // Text styles with better defaults
    if (style.fontSize) {
      inlineStyles.fontSize = `${style.fontSize}px`;
    }

    if (style.fontWeight) {
      inlineStyles.fontWeight = style.fontWeight.toString();
    }

    if (style.lineHeight) {
      if (style.lineHeight < 3) {
        // Relative line height
        inlineStyles.lineHeight = style.lineHeight.toString();
      } else {
        // Absolute line height in pixels
        inlineStyles.lineHeight = `${style.lineHeight}px`;
      }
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

  private mapAlignToCSS(align: string): string {
    const map: Record<string, string> = {
      start: "flex-start",
      center: "center",
      end: "flex-end",
      stretch: "stretch"
    };
    return map[align] || "flex-start";
  }

  private mapJustifyToCSS(justify: string): string {
    const map: Record<string, string> = {
      start: "flex-start",
      center: "center",
      end: "flex-end",
      "space-between": "space-between",
      "space-around": "space-around"
    };
    return map[justify] || "flex-start";
  }

  private addWarning(message: string) {
    this.warnings.push(message);
  }
}