"use strict";
// Utility functions for color conversion, typography mapping, etc.
Object.defineProperty(exports, "__esModule", { value: true });
exports.FONT_FALLBACKS = void 0;
exports.hexToRgb = hexToRgb;
exports.rgbToHex = rgbToHex;
exports.figmaColorToHex = figmaColorToHex;
exports.mapFigmaFontToWebFont = mapFigmaFontToWebFont;
exports.generateSlug = generateSlug;
exports.generateId = generateId;
exports.sanitizeFileName = sanitizeFileName;
exports.figmaConstraintsToCSS = figmaConstraintsToCSS;
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}
function rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
function figmaColorToHex(figmaColor) {
    const r = Math.round(figmaColor.r * 255);
    const g = Math.round(figmaColor.g * 255);
    const b = Math.round(figmaColor.b * 255);
    return rgbToHex(r, g, b);
}
// Font mapping from Figma fonts to web-safe fallbacks
exports.FONT_FALLBACKS = {
    "Inter": "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    "Roboto": "Roboto, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    "Open Sans": "'Open Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    "Helvetica": "Helvetica, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    "Arial": "Arial, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    "Times New Roman": "'Times New Roman', Times, serif",
    "Georgia": "Georgia, Times, serif",
    "Courier New": "'Courier New', Courier, monospace",
    "Monaco": "Monaco, 'Courier New', Courier, monospace"
};
function mapFigmaFontToWebFont(figmaFont) {
    return exports.FONT_FALLBACKS[figmaFont] || `${figmaFont}, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;
}
function generateSlug(name) {
    return name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}
function generateId() {
    return Math.random().toString(36).substr(2, 9);
}
function sanitizeFileName(name) {
    return name.replace(/[^a-z0-9.-]/gi, '_');
}
// Convert Figma constraints to CSS responsive behavior
function figmaConstraintsToCSS(constraints) {
    const styles = {};
    // This is a simplified version - in a real implementation,
    // you'd need to handle Figma's constraint system more thoroughly
    if (constraints?.horizontal === "STRETCH") {
        styles.width = "100%";
    }
    if (constraints?.vertical === "STRETCH") {
        styles.height = "100%";
    }
    return styles;
}
