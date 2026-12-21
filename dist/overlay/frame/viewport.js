export const limits = { min: 240, max: 3840 };
export function viewportSize(viewport, [width, height]) {
    switch (viewport) {
        case 'desktop': return { width, height };
        case 'tablet': return { width: 820, height: 1024 };
        case 'mobile': return { width: 390, height: 844 };
        default: return viewport;
    }
}
export function fitScale(size, [width, height]) {
    // Leave room around the page for the controls and both grab edges.
    return Math.max(.01, Math.min(1, (width - 60) / size.width, (height - 128) / size.height));
}
export function clampSize(value) {
    return Math.max(limits.min, Math.min(limits.max, Math.round(value)));
}
// Freeze the initial transform during a gesture. Re-reading the moving ruler's
// origin or scale here would compound each delta as the preview shrinks.
export function rulerValue(start, delta, scale, centered) {
    return clampSize(start + delta * (centered ? 2 : 1) / scale);
}
//# sourceMappingURL=viewport.js.map