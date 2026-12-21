import { previewCSS } from './liveStyles.js';
/** Only preview unambiguous, bounded CSS values. Codex still owns the source edit. */
export function quickEdits(note, button, fonts = []) {
    const text = note.trim().toLowerCase();
    if (!/^(?:please )?(?:make|set|use|switch|change|turn|apply|give)\b/.test(text) ||
        /\b(?:not|don't|without|avoid|instead|if|except|remove|undo|revert|from|only on|preview only)\b|[?;{}]/.test(text))
        return {};
    const base = text.split(/\b(?:hover|keep)\b/)[0];
    if (/\bon\s*$/.test(base) && text.includes('hover'))
        return {};
    const edits = {};
    const hex = base.match(/#(?:[\da-f]{6}|[\da-f]{3})\b/g);
    const colors = hex || base.match(/\b(?:red|orange|coral|blue|green|pink|purple|yellow|white|black|teal|gold|tomato|navy|gray|grey|lime|turquoise|transparent)\b/g);
    if (colors?.length === 1 && !/\b(?:border|shadow|outline|gradient|icon|stroke|focus|pressed|active)\b/.test(base)) {
        const fill = /\b(?:background|fill|bg)\b/.test(base);
        const ink = /\b(?:text|font|foreground|label|title|heading)\b/.test(base);
        if (!(fill && ink))
            edits[fill || (button && !ink) ? 'background-color' : 'color'] = colors[0];
    }
    const px = base.match(/\b(\d{1,3}(?:\.\d+)?)px\b/g);
    if (px?.length === 1) {
        if (/\b(?:radius|corners?)\b/.test(base))
            edits['border-radius'] = px[0];
        else if (/\b(?:font|text)(?:[- ]size)?\b/.test(base) && parseFloat(px[0]) >= 6 && parseFloat(px[0]) <= 256)
            edits['font-size'] = px[0];
    }
    const font = base.match(/\b(?:font(?:[- ]family)?|typeface|typography)\s+(?:(?:to|as)\s+)?["']?([a-z][a-z0-9 -]{0,60}?)["']?[.!]?\s*$/)?.[1];
    let family = fonts.find(name => name.toLowerCase() === font);
    // Accept one extra keystroke only when it identifies a unique known family.
    if (!family && font && font.length >= 8) {
        const variants = new Set(Array.from(font, (_, i) => font.slice(0, i) + font.slice(i + 1)));
        const possible = [...new Set(fonts)].filter(name => variants.has(name.toLowerCase()));
        if (possible.length === 1)
            family = possible[0];
    }
    if (family)
        edits['font-family'] = '"' + family + '"';
    return edits;
}
// Link the live DOM to source without shipping an entire CSS file or a DOM dump.
function styleHint(target) {
    const document = target.ownerDocument;
    const matches = [];
    for (const sheet of document.styleSheets) {
        if (sheet.disabled || !(sheet.ownerNode instanceof document.defaultView.HTMLElement) || sheet.ownerNode.hasAttribute('data-design-ide'))
            continue;
        const file = sheet.href ? new URL(sheet.href).pathname : sheet.ownerNode.dataset.viteDevId?.split('/').pop();
        if (!file)
            continue;
        try {
            for (const rule of sheet.cssRules) {
                if (!(rule instanceof document.defaultView.CSSStyleRule) || !target.matches(rule.selectorText.replace(/:hover\b/g, '')))
                    continue;
                const props = ['color', 'background-color', 'font-family', 'font-size', 'border-radius']
                    .map(name => [name, rule.style.getPropertyValue(name)]).filter(([, v]) => v && !v.includes('url('))
                    .map(([name, v]) => name + ':' + v).join('; ');
                if (props)
                    matches.push(file + ' ' + rule.selectorText + ' { ' + props + ' }');
            }
        }
        catch { /* Cross-origin and protected stylesheets are optional. */ }
    }
    return matches.slice(-5).join('\n').slice(0, 1400);
}
export function prepareEdit(note, selector, document = window.document) {
    const globalFont = /\b(?:main|default|site|page|global|body|primary)\s+(?:font|typeface|typography)\b/i.test(note);
    const key = globalFont ? 'html' : selector;
    if (!key)
        return;
    const targets = document.querySelectorAll(key);
    const target = targets[0];
    if (targets.length !== 1 || !(target instanceof document.defaultView.HTMLElement) || target.closest('[data-design-ide]'))
        return;
    // A declared face can be available but still unloaded until its first use.
    const declared = [...new Set([...document.fonts].filter(face => face.status !== 'error').map(face => face.family.replace(/["']/g, '')))];
    const fonts = [...declared, 'Arial', 'Georgia', 'Times New Roman', 'Verdana', 'Courier New', 'Helvetica'];
    let hint = styleHint(target);
    if (declared.length && /\b(?:font|typeface|typography)\b/i.test(note)) {
        hint += '\nDeclared @font-face families: ' + declared.slice(0, 12).join(', ');
    }
    const edits = quickEdits(note, target.matches('button,[role=button]'), fonts);
    const css = previewCSS({ [key]: edits }, true);
    return { hint, css, key, edits };
}
// Check the host after the temporary stylesheet has been removed, allowing
// time for Vite's replacement link, web fonts and CSS transitions to settle.
export function matchesPage(edit, document = window.document) {
    const { target: key, property, value } = edit;
    if (edit.changes?.length) {
        const hovered = document.querySelector(key)?.matches(':hover');
        return edit.changes.every(c => {
            if (c.hover && !hovered)
                return true;
            if (!c.hover && hovered && edit.changes?.some(h => h.hover && h.property === c.property))
                return true;
            return matchesPage({ file: edit.file, target: key, ...c }, document);
        });
    }
    const target = document.querySelector(key);
    if (!target)
        return false;
    const style = getComputedStyle(target);
    const actual = style.getPropertyValue(property);
    if (property === 'font-family') {
        return actual.split(',')[0].replace(/["']/g, '').toLowerCase() === value.toLowerCase()
            && document.fonts.check('16px "' + value + '"');
    }
    if (property === 'box-shadow' || property === 'padding') {
        const probe = document.createElement('span');
        probe.style.cssText = 'all:initial;position:fixed;visibility:hidden;pointer-events:none';
        probe.style.setProperty(property, value);
        document.body.appendChild(probe);
        const expected = getComputedStyle(probe).getPropertyValue(property);
        probe.remove();
        return actual === expected;
    }
    if (!property.endsWith('color'))
        return actual === value;
    const ctx = document.createElement('canvas').getContext('2d');
    if (!ctx)
        return false;
    ctx.fillStyle = value;
    const expected = ctx.fillStyle;
    ctx.fillStyle = actual;
    return expected === ctx.fillStyle;
}
//# sourceMappingURL=quickPreview.js.map