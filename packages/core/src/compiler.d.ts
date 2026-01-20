import { ProjectSnapshot, Node } from './schema';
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
export declare class Compiler {
    private warnings;
    compile(snapshot: ProjectSnapshot, options?: CompilerOptions): CompiledSnapshot;
    private compileNode;
    private compileLayout;
    private compileStyles;
    private mapAlignToCSS;
    private mapJustifyToCSS;
    private addWarning;
}
