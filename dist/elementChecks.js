/** Compare resolved sRGB colors, not authored spellings. Never guess over a photo. */
export function normalizeColor(value) {
    const color = value.trim().toLowerCase();
    if (/^#[a-f\d]{3}$/.test(color))
        return '#' + [...color.slice(1)].map(c => c + c).join('');
    const match = color.match(/^rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*1)?\s*\)$/);
    return match ? '#' + match.slice(1).map(c => Number(c).toString(16).padStart(2, '0')).join('') : color;
}
export function contrast(foreground, background) {
    const colors = [foreground, background].map(normalizeColor);
    if (!colors.every(color => /^#[a-f\d]{6}$/.test(color)))
        return;
    const [a, b] = colors.map(color => {
        const [r, g, b] = color.slice(1).match(/../g).map(c => {
            const n = parseInt(c, 16) / 255;
            return n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4;
        });
        return .2126 * r + .7152 * g + .0722 * b;
    });
    return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
}
export function solidSurface(el) {
    let surface;
    const view = el.ownerDocument.defaultView;
    for (let node = el; node; node = node.parentElement) {
        const s = view.getComputedStyle(node);
        if (s.opacity !== '1' || s.mixBlendMode !== 'normal' || s.filter !== 'none')
            return;
        if (surface)
            continue;
        if (s.backgroundImage !== 'none')
            return;
        if (s.backgroundColor !== 'rgba(0, 0, 0, 0)')
            surface = normalizeColor(s.backgroundColor);
    }
    return surface;
}
//# sourceMappingURL=elementChecks.js.map