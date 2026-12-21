import { cssLanguage } from '@codemirror/lang-css';
import { rgbHex } from './liveStyles.js';
const inherited = /^(--|color$|font($|-)|line-height$|letter-spacing$|word-spacing$|text-(align|indent|transform|shadow)|white-space$|visibility$|cursor$|list-style|direction$|writing-mode$|overflow-wrap$|word-break$)/;
// CSSStyleDeclaration iteration expands a single shorthand into many fields.
// Parse its serialization instead so padding, border, font etc. stay editable.
export function declarations(css, ancestor = false) {
    const properties = [];
    const text = 'x{' + css + '}';
    cssLanguage.parser.parse(text).iterate({ enter(node) {
            if (node.name !== 'Declaration')
                return;
            const colon = node.node.getChild(':');
            if (!colon)
                return;
            const name = text.slice(node.from, colon.from).trim();
            if (ancestor && !inherited.test(name))
                return;
            const important = node.node.getChild('Important');
            const value = text.slice(colon.to, important?.from ?? node.to).trim();
            if (value)
                properties.push({ name, value, important: !!important });
            return false;
        } });
    return properties;
}
export function matchedRules(el) {
    const doc = el.ownerDocument, view = doc.defaultView;
    const groups = [];
    const ancestors = [];
    for (let n = el; n; n = n.parentElement) {
        ancestors.push(n);
        groups.push([]);
    }
    const add = (i, selector, origin, style, media = '') => {
        const properties = declarations(style.cssText, i > 0);
        if (properties.length)
            groups[i].push({ selector, origin, media, properties,
                inherited: i ? ancestors[i].localName + (ancestors[i].id ? '#' + ancestors[i].id : '') : undefined });
    };
    function scan(rules, origin, media = '') {
        for (const rule of rules) {
            if (rule instanceof view.CSSStyleRule) {
                for (const [i, node] of ancestors.entries()) {
                    try {
                        if (node.matches(rule.selectorText))
                            add(i, rule.selectorText, origin, rule.style, media);
                    }
                    catch { /* Unsupported selector. */ }
                }
            }
            else if (rule instanceof view.CSSMediaRule) {
                if (view.matchMedia(rule.conditionText).matches)
                    scan(rule.cssRules, origin, rule.conditionText);
            }
            else if (rule instanceof view.CSSSupportsRule) {
                if (view.CSS.supports(rule.conditionText))
                    scan(rule.cssRules, origin, media);
            }
            else if (rule instanceof view.CSSImportRule && rule.styleSheet) {
                sheet(rule.styleSheet);
            }
            else if ('cssRules' in rule)
                scan(rule.cssRules, origin, media);
        }
    }
    function sheet(sheet) {
        const owner = sheet.ownerNode;
        if (sheet.disabled || (sheet.media.mediaText && !view.matchMedia(sheet.media.mediaText).matches))
            return;
        if (owner?.dataset.designIde && owner.dataset.designIde !== 'source')
            return;
        const path = owner?.dataset.viteDevId || owner?.dataset.sourceFile || (sheet.href && new URL(sheet.href).pathname);
        try {
            scan(sheet.cssRules, path?.split('/').at(-1) || 'Embedded');
        }
        catch { /* Cross-origin sheet. */ }
    }
    for (const item of [...doc.styleSheets, ...doc.adoptedStyleSheets])
        sheet(item);
    ancestors.forEach((node, i) => { if (node.style.length)
        add(i, 'element.style', 'Inline', node.style); });
    return groups.flatMap(group => group.reverse());
}
export function validValue(name, value) {
    // Never interpolate a second declaration or rule into the scoped preview.
    return /^(?:--[\w-]+|[a-z-][\w-]*)$/i.test(name) && !!value.trim() &&
        !/[;{}]|\/\*|!\s*important/i.test(value) && CSS.supports(name, value);
}
export function hexColor(value) {
    const match = value.match(/^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i);
    if (match)
        return match[1].length < 5 ? '#' + [...match[1]].map(x => x + x).join('') : value;
    const alpha = value.match(/^rgba\(.*?,\s*([\d.]+)\)$/)?.[1];
    const hex = rgbHex(value);
    if (value === 'transparent' || value === 'rgba(0, 0, 0, 0)')
        return '#00000000';
    return hex && alpha ? hex + Math.round(+alpha * 255).toString(16).padStart(2, '0') : hex;
}
//# sourceMappingURL=ruleReader.js.map