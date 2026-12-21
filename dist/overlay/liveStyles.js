// A preview is deliberately not an inline mutation. Removing the stylesheet
// restores host declarations (including changes the host made during preview).
export function previewCSS(drafts, live = false, exclude) {
    // A unique host selector may also match controls mounted later by the IDE.
    const guard = live ? ':not(:where([data-design-ide], [data-design-ide] *))' : '';
    return Object.entries(drafts).filter(([selector, edits]) => selector !== exclude && Object.keys(edits).length)
        .map(([selector, edits]) => `${selector}${guard} {\n${Object.entries(edits)
        .map(([key, value]) => `  ${key}: ${value}${live ? ' !important' : ''};`).join('\n')}\n}`).join('\n\n');
}
export function updateDraft(drafts, selector, property, value) {
    const next = { ...drafts };
    const edits = { ...drafts[selector] };
    // Reinsert the last edit after overlapping shorthands (e.g. background).
    if (property)
        delete edits[property];
    if (property && value)
        edits[property] = value;
    if (!property || !Object.keys(edits).length)
        delete next[selector];
    else
        next[selector] = edits;
    return next;
}
export function rgbHex(color) {
    const channels = color.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!channels || color === 'rgba(0, 0, 0, 0)')
        return '';
    return '#' + channels.slice(1).map(value => Number(value).toString(16).padStart(2, '0')).join('');
}
//# sourceMappingURL=liveStyles.js.map