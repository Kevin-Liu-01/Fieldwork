import DOMPurify from 'dompurify';
import morphdom from 'morphdom';
import { htmlLanguage } from '@codemirror/lang-html';
import { reactLocation, rewriteJSX } from './jsxMarkup.js';
import { instanceKey, patchRecord, patchValues } from './valueTrace.js';
const hidden = '[data-design-ide],script,style,input[type=hidden],nextjs-portal';
export function markup(el) {
    const doc = document.implementation.createHTMLDocument('');
    const root = doc.importNode(el, false);
    for (const child of el.childNodes) {
        if (child.nodeType === 1 && child.matches(hidden))
            continue;
        root.append(doc.importNode(child, true));
    }
    root.querySelectorAll(hidden).forEach(n => n.remove());
    for (const field of [root, ...root.querySelectorAll('input,textarea,[contenteditable]')]) {
        if (field.matches('input'))
            field.removeAttribute('value');
        if (field.matches('textarea,[contenteditable]'))
            field.textContent = '';
    }
    return root.outerHTML;
}
// Parse in an inert document. Never attach the untrusted string, even when
// restoring a previously saved edit from this origin's localStorage.
function parse(el, text) {
    if (text.length > 64000)
        throw Error('Select a smaller element (64 KB limit).');
    htmlLanguage.parser.parse(text).iterate({ enter(node) {
            if (node.type.isError || /^(Mismatched|Incomplete)/.test(node.name) ||
                (node.name === 'Element' && node.node.getChild('OpenTag') && !node.node.getChild('CloseTag')))
                throw Error('Finish the HTML on line ' + text.slice(0, node.from).split('\n').length + '.');
        } });
    const doc = document.implementation.createHTMLDocument('');
    let root;
    if (el === el.ownerDocument.body) {
        if (!/^<body[\s>]/i.test(text.trim()) || !/<\/body>$/i.test(text.trim()))
            throw Error('Keep the outer <body> tag.');
        doc.documentElement.innerHTML = text;
        root = doc.body;
    }
    else {
        const template = doc.createElement('template');
        template.innerHTML = text.trim();
        root = template.content.childNodes.length === 1 ? template.content.firstElementChild : null;
    }
    if (!root || root.localName !== el.localName || root.id !== el.id)
        throw Error('Keep one <' + el.localName + '> with the same ID. Edit its parent to replace it.');
    if (root.matches(hidden) || root.querySelector(hidden))
        throw Error('Scripts, styles and private elements cannot be edited here.');
    DOMPurify.sanitize(root, { IN_PLACE: true, ADD_ATTR: ['fetchpriority'],
        FORBID_TAGS: ['style', 'template', 'form', 'link', 'meta', 'base', 'iframe', 'object', 'embed'], FORBID_ATTR: ['is', 'srcdoc'] });
    for (const item of DOMPurify.removed) {
        // IDs like "title" collide with document properties. Preserve an existing
        // ID on the same tag, but don't allow a draft to introduce such a name.
        if ('attribute' in item && item.attribute?.name === 'id') {
            const id = item.attribute.value;
            const existing = el.ownerDocument.getElementById(id);
            if (item.from instanceof Element && existing && el.contains(existing) &&
                existing.localName === item.from.localName && !existing.closest('[data-design-ide]')) {
                item.from.setAttribute('id', id);
                continue;
            }
        }
        throw Error('Remove unsafe tags, URLs or event handlers.');
    }
    return root;
}
export function exactSource(el, match, before) {
    if (!match)
        return;
    if (match.binding && 'action' in match.binding)
        return match;
    if (/\.[jt]sx$/.test(match.file))
        return match;
    try {
        const original = before === undefined ? el : parse(el, before);
        if (parse(el, match.before.slice(match.from, match.to)).isEqualNode(original))
            return match;
    }
    catch { /* A dynamic element is not a safe source replacement. */ }
}
export function jsxDraft(el, source, draft) {
    if (!source || !draft || draft.issue)
        return;
    const { file, before, from, to } = source;
    try {
        const action = source.binding;
        if (action && 'action' in action && action.field) {
            const left = parse(el, draft.before), right = parse(el, draft.text);
            const { name, id, values } = action.record;
            if (!left.cloneNode(false).isEqualNode(right.cloneNode(false)) || left.childElementCount || right.childElementCount ||
                left.textContent !== values[action.field])
                throw Error('Edit only the text for ' + action.field + '.');
            const changes = { [action.field]: right.textContent ?? '' };
            return { label: name + '[' + id + ']', record: { changes, save: () => action.save(changes) } };
        }
        if (!/\.[jt]sx$/.test(file))
            return;
        const changes = [];
        const code = rewriteJSX(file, before.slice(from, to), parse(el, draft.before), parse(el, draft.text), changes);
        if (changes.length) {
            if (source.key !== instanceKey(el))
                throw Error('The selected record changed. Select it again.');
            const binding = source.binding;
            if (binding) {
                if ('error' in binding)
                    throw Error(binding.error);
                const patch = patchRecord(source.trace, binding.record, changes);
                const { name, id } = binding.record;
                return { label: name + '[' + id + ']', record: { changes: patch, save: () => binding.save(patch) } };
            }
            return patchValues(source.trace, changes);
        }
        return { code, source: undefined, label: undefined };
    }
    catch (error) {
        return { issue: error.message };
    }
}
export function preview(el, text) {
    const root = parse(el, text);
    if (el.isEqualNode(root))
        return;
    const reserved = new WeakMap();
    // Keep matching nodes (and their event listeners) alive. Never reconcile
    // editor chrome, bootstrap scripts or private form state into user HTML.
    const protectedNode = (node) => node.nodeType === 1 && node.matches(hidden);
    morphdom(el, root, {
        getNodeKey: node => {
            if (!protectedNode(node))
                return node.id;
            if (!reserved.has(node))
                reserved.set(node, Symbol());
            return reserved.get(node);
        },
        onBeforeNodeDiscarded: node => !protectedNode(node),
        onBeforeElUpdated: (from, to) => !protectedNode(from) && !from.matches('textarea,[contenteditable]') && !from.isEqualNode(to)
    });
}
// Classes are editable. Use the nearest unique ID and a structural suffix
// instead of keying drafts by the classes the user is changing.
export function markupKey(el) {
    const parts = [];
    for (let n = el; n; n = n.parentElement) {
        if (n.id && el.ownerDocument.querySelectorAll('#' + CSS.escape(n.id)).length === 1) {
            parts.unshift('#' + CSS.escape(n.id));
            break;
        }
        if (n === el.ownerDocument.body) {
            parts.unshift('body');
            break;
        }
        let index = 1;
        for (let p = n.previousElementSibling; p; p = p.previousElementSibling)
            if (p.localName === n.localName)
                index++;
        parts.unshift(n.localName + ':nth-of-type(' + index + ')');
    }
    const selector = parts.join(' > ');
    const key = instanceKey(el);
    return key === undefined ? selector : selector + '\0' + key;
}
export class MarkupSession {
    constructor(key, initial = new Map()) {
        this.key = key;
        this.drafts = new Map();
        this.stored = null;
        this.saved = new Map(initial);
        if (!key)
            return;
        try {
            this.stored = localStorage.getItem(key);
            if (this.stored)
                this.saved = new Map(JSON.parse(this.stored));
        }
        catch { /* Private browsing or invalid stored data; keep editing in memory. */ }
    }
    snapshot() {
        const patches = new Map(this.saved);
        for (const [key, draft] of this.drafts)
            if (draft.preview !== draft.before)
                patches.set(key, draft.preview);
        return patches;
    }
    apply(page, original = false) {
        const patches = original ? new Map(Array.from(this.drafts, ([key, draft]) => [key, draft.before])) : this.snapshot();
        for (const [key, text] of patches) {
            try {
                const el = page.querySelector(key.split('\0')[0]);
                if (el && this.drafts.has(key) && markupKey(el) !== key)
                    continue;
                // Pre-JSX versions saved rendered HTML in localStorage. Don't put
                // those snapshots back over React's current source on every reload.
                if (el && !this.drafts.has(key) && reactLocation(el))
                    continue;
                if (el && page.body.contains(el) && !el.closest('[data-design-ide]'))
                    preview(el, text);
            }
            catch { /* A new page revision may no longer support this patch. */ }
        }
    }
    change(el, text, before, source) {
        const key = markupKey(el);
        const draft = this.drafts.get(key) ?? { before, text, preview: before, source };
        if (draft.busy)
            return;
        draft.text = text;
        draft.error = draft.issue = undefined;
        this.drafts.set(key, draft);
        try {
            preview(el, text);
            draft.preview = text;
            if (text === draft.before)
                this.drafts.delete(key);
        }
        catch (e) {
            draft.issue = e.message;
        }
    }
    async save(key, source, write, jsx) {
        const draft = this.drafts.get(key);
        if (!draft || draft.busy || draft.issue)
            return;
        draft.busy = true;
        try {
            if (jsx?.record)
                await jsx.record.save();
            else if (source) {
                if (source.binding && 'action' in source.binding)
                    throw Error('No verified Server Action change.');
                if (/\.[jt]sx$/.test(source.file) && !jsx?.code)
                    throw Error('No matching JSX draft. Review the source.');
                await write(source, jsx?.code ?? draft.text);
            }
            else {
                const patches = new Map(this.saved);
                patches.delete(key);
                patches.set(key, draft.text);
                if (this.key) {
                    if (this.stored !== localStorage.getItem(this.key))
                        throw Error('HTML changed in another tab. Reload before saving.');
                    const value = JSON.stringify([...patches]);
                    localStorage.setItem(this.key, value);
                    this.stored = value;
                }
                this.saved = patches;
            }
            this.drafts.delete(key);
            return true;
        }
        catch (e) {
            draft.error = e.message;
        }
        finally {
            draft.busy = false;
        }
    }
}
//# sourceMappingURL=markup.js.map