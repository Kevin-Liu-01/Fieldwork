/** Build a short, reasonably-unique CSS selector for an element. */
export function cssSelectorFor(el) {
    const document = el.ownerDocument;
    if (el === document.body || el === document.documentElement)
        return el.localName;
    const parts = [];
    let node = el;
    while (node && node !== document.body) {
        let part = node.tagName.toLowerCase();
        const stableClasses = Array.from(node.classList)
            .filter((c) => !/[[\]:\\/]/.test(c)) // skip tailwind arbitrary/variant classes
            .slice(0, 2);
        if (stableClasses.length)
            part += '.' + stableClasses.map((c) => CSS.escape(c)).join('.');
        const parent = node.parentElement;
        if (parent) {
            const siblings = Array.from(parent.children).filter((s) => s.tagName === node.tagName);
            if (siblings.length > 1)
                part += `:nth-of-type(${siblings.indexOf(node) + 1})`;
        }
        parts.unshift(part);
        if (node.id && document.querySelectorAll('#' + CSS.escape(node.id)).length === 1) {
            parts[0] = `#${CSS.escape(node.id)}`;
            break;
        }
        if (document.querySelectorAll(parts.join(' > ')).length === 1)
            break;
        node = node.parentElement;
    }
    return (node === document.body ? 'body > ' : '') + parts.join(' > ');
}
// The same target is used for hover, selection, context menus and arrow tips.
// SVG paths and decorative children of a button are not separate controls.
export function componentFor(node) {
    if (!node || node.closest('[data-design-ide]'))
        return null;
    const document = node.ownerDocument;
    const el = node.closest('input,textarea,select,button,a[href],[role="button"],[role="tab"],[role="menuitem"],label') ?? node.closest(':not(svg,svg *)');
    return el instanceof document.defaultView.HTMLElement && el !== document.body && el !== document.documentElement ? el : null;
}
export function elementFor(selector, document = window.document) {
    if (!selector)
        return null;
    try {
        const el = document.querySelector(selector);
        return el instanceof document.defaultView.HTMLElement && el !== document.documentElement && el !== document.body && !el.closest('[data-design-ide]') ? el : null;
    }
    catch {
        return null;
    }
}
export function componentName(el) {
    const name = el.getAttribute('aria-label') || el.getAttribute('alt') || el.getAttribute('placeholder')
        || (el.childElementCount < 4 && el.textContent?.trim().replace(/\s+/g, ' '));
    return (name && name.length <= 48 ? name : el.id || el.localName).slice(0, 48);
}
//# sourceMappingURL=elementPicker.js.map