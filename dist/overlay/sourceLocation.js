import { cssLanguage } from '@codemirror/lang-css';
import { htmlLanguage } from '@codemirror/lang-html';
import { javascriptLanguage, tsxLanguage, typescriptLanguage, jsxLanguage } from '@codemirror/lang-javascript';
export function localSelector(el, target, rule) {
    if (!rule || rule === '*')
        return target;
    const matches = el.ownerDocument.querySelectorAll(rule);
    if (!rule.includes(',') && matches.length === 1 && matches[0] === el)
        return rule;
    // Keep the author's state selectors and specificity on a shared rule.
    return target + ':is(' + rule + ')';
}
export function sourceLocation(el, file, text) {
    const view = el.ownerDocument.defaultView;
    const hits = [];
    if (file.endsWith('.css')) {
        cssLanguage.parser.parse(text).iterate({ enter(node) {
                if (node.name !== 'RuleSet')
                    return;
                const block = node.node.getChild('Block');
                if (!block)
                    return;
                const selector = text.slice(node.from, block.from).trim();
                try {
                    const base = selector.replace(/:(hover|active|focus-visible|focus-within|focus)\b/g, '');
                    if (!el.matches(selector) && (base === selector || !el.matches(base)))
                        return;
                    let media = '';
                    for (let n = node.node.parent; n; n = n.parent) {
                        if (n.name === 'MediaStatement') {
                            media = text.slice(n.from, n.getChild('Block').from).replace(/^@media\s*/, '').trim();
                            if (!view.matchMedia(media).matches)
                                return;
                        }
                    }
                    const rank = el.id && selector.includes('#' + CSS.escape(el.id)) ? 3 :
                        [...el.classList].some(c => selector.includes('.' + CSS.escape(c))) ? 2 : selector === '*' ? 0 : 1;
                    hits.push({ label: selector + (media ? ' · ' + media : ''), rank: rank - (base !== selector ? .5 : 0), pos: node.from, block: block.from, end: node.to, selector, media });
                }
                catch { /* Ignore invalid or unsupported selectors. */ }
            } });
        hits.sort((a, b) => b.rank - a.rank || Number(!!b.media) - Number(!!a.media) || b.pos - a.pos);
    }
    else {
        const needles = [...(el.id ? ['id="' + el.id + '"', "id='" + el.id + "'", "'" + el.id + "'", '"' + el.id + '"'] : []),
            ...[...el.classList].filter(c => c.length > 2), ...(el.childElementCount === 0 && el.innerText?.trim().length > 4 ? [el.innerText.trim()] : [])];
        const needle = needles.find(part => text.includes(part));
        if (needle) {
            const pos = text.indexOf(needle);
            const language = file.endsWith('.html') ? htmlLanguage : file.endsWith('.tsx') ? tsxLanguage :
                file.endsWith('.ts') ? typescriptLanguage : file.endsWith('.jsx') ? jsxLanguage : javascriptLanguage;
            let node = language.parser.parse(text).resolveInner(pos, 1);
            while (node.parent && !['Element', 'JSXElement', 'VariableDeclaration', 'ExpressionStatement', 'FunctionDeclaration'].includes(node.name))
                node = node.parent;
            const block = node.parent && node.to >= pos + needle.length;
            hits.push({ label: needle, pos: block ? node.from : pos, end: block ? node.to : undefined, rank: needle.startsWith('id=') ? 4 : 2 });
        }
    }
    return hits;
}
//# sourceMappingURL=sourceLocation.js.map