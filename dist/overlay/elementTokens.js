// CSSOM reports authored var() references even when the computed style
// resolves to a literal. Label these as references, not cascade winners.
export function elementVariables(el) {
    const doc = el.ownerDocument, view = doc.defaultView;
    const vars = new Map();
    function declarations(style) {
        for (const prop of style) {
            if (prop.startsWith('--'))
                continue;
            for (const match of style.getPropertyValue(prop).matchAll(/var\(\s*(--[\w-]+)/g)) {
                const names = vars.get(match[1]) ?? new Set();
                names.add(prop);
                vars.set(match[1], names);
            }
        }
    }
    function scan(rules) {
        for (const rule of rules) {
            if (rule instanceof view.CSSStyleRule) {
                try {
                    if (el.matches(rule.selectorText))
                        declarations(rule.style);
                }
                catch { /* unsupported selector */ }
            }
            else if ('cssRules' in rule) {
                if (rule instanceof view.CSSMediaRule && !view.matchMedia(rule.conditionText).matches)
                    continue;
                if (rule instanceof view.CSSSupportsRule && !view.CSS.supports(rule.conditionText))
                    continue;
                scan(rule.cssRules);
            }
        }
    }
    for (const sheet of doc.styleSheets) {
        if (sheet.disabled || (sheet.media.mediaText && !view.matchMedia(sheet.media.mediaText).matches))
            continue;
        try {
            scan(sheet.cssRules);
        }
        catch { /* cross-origin sheet */ }
    }
    declarations(el.style);
    return vars;
}
//# sourceMappingURL=elementTokens.js.map