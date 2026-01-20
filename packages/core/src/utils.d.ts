export declare function hexToRgb(hex: string): {
    r: number;
    g: number;
    b: number;
} | null;
export declare function rgbToHex(r: number, g: number, b: number): string;
export declare function figmaColorToHex(figmaColor: {
    r: number;
    g: number;
    b: number;
    a?: number;
}): string;
export declare const FONT_FALLBACKS: Record<string, string>;
export declare function mapFigmaFontToWebFont(figmaFont: string): string;
export declare function generateSlug(name: string): string;
export declare function generateId(): string;
export declare function sanitizeFileName(name: string): string;
export declare function figmaConstraintsToCSS(constraints: any): Record<string, string>;
