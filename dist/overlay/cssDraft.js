import { cssLanguage } from '@codemirror/lang-css';
import { sourceLocation, localSelector } from './sourceLocation.js';
function properties(rule) {
    const values = new Map();
    const block = cssLanguage.parser.parse(rule).topNode.firstChild?.getChild('Block');
    for (const node of block?.getChildren('Declaration') ?? []) {
        const colon = node.getChild(':');
        if (!colon)
            continue;
        const name = rule.slice(node.from, colon.from).trim();
        const end = node.getChild('Important')?.from ?? node.to;
        const value = rule.slice(colon.to, end).trim();
        const from = rule.indexOf(value, colon.to);
        values.set(name, { from, to: from + value.length, value, start: node.from, end: node.to + Number(rule[node.to] === ';') });
    }
    return values;
}
export function writeDeclarations(rule, edits) {
    const fields = properties(rule);
    const patches = [];
    const add = [];
    for (const [name, value] of Object.entries(edits)) {
        const field = fields.get(name);
        if (field)
            patches.push({ ...field, value });
        else
            add.push(name + ': ' + value + ';');
    }
    if (add.length) {
        const at = rule.slice(0, -1).trimEnd().length;
        const sep = /[;{]/.test(rule[at - 1]) ? '' : ';';
        patches.push({ from: at, to: at, value: sep + '\n  ' + add.join('\n  ') + (rule.slice(at).includes('\n') ? '' : '\n') });
    }
    for (const { from, to, value } of patches.sort((a, b) => b.from - a.from))
        rule = rule.slice(0, from) + value + rule.slice(to);
    return rule;
}
export function focusCSS(el, selector, text) {
    const hit = sourceLocation(el, 'draft.css', text).find(h => h.selector && !/:(hover|active|focus|visited)\b/.test(h.selector));
    const target = localSelector(el, selector, hit?.selector);
    const shared = target !== hit?.selector;
    const start = shared ? hit?.end ?? text.length : hit.pos;
    const end = hit?.end ?? text.length;
    const rule = shared ? target + ' {\n}' : text.slice(start, end);
    const fields = properties(rule);
    return { rule, fields, shared, start, end, target, media: hit?.media,
        write: (edits) => !Object.keys(edits).length ? text :
            text.slice(0, start) + (shared ? '\n' : '') + writeDeclarations(rule, edits) + text.slice(end)
    };
}
// Compare against disk, not against the previous slider position. A reset
// replaces only this rule, even if other elements have outstanding changes.
export function selectionDraft(el, selector, text, before) {
    const current = focusCSS(el, selector, text);
    const original = focusCSS(el, selector, before);
    const same = !original.shared && original.target === current.target && original.media === current.media;
    const edits = {};
    for (const [name, { value }] of current.fields) {
        if (!same || original.fields.get(name)?.value !== value)
            edits[name] = value;
    }
    const prefix = text.slice(0, current.start);
    const reset = current.shared ? text : (same ? prefix + original.rule : prefix.replace(/\n$/, '')) + text.slice(current.end);
    function change(name, value) {
        if (!name)
            return reset;
        if (value)
            return current.write({ [name]: value });
        const saved = same && original.fields.get(name);
        if (saved)
            return current.write({ [name]: saved.value });
        const field = current.fields.get(name);
        if (!field)
            return text;
        const rule = current.rule.slice(0, field.start).trimEnd() + current.rule.slice(field.end);
        return !same && !properties(rule).size ? reset : prefix + rule + text.slice(current.end);
    }
    return { edits, reset, change, ...current };
}
//# sourceMappingURL=cssDraft.js.map