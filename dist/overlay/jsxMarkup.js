import { jsxLanguage, tsxLanguage } from '@codemirror/lang-javascript';
import { cssLanguage } from '@codemirror/lang-css';
export function reactLocation(el) {
    const id = Object.keys(el).find(key => key.startsWith('__reactFiber$'));
    if (!id)
        return;
    const fiber = el[id];
    const source = fiber?._debugSource;
    const frame = fiber?._debugStack?.stack?.match(/([\/\w.-]+\.[jt]sx):(\d+):\d+/);
    return { owner: fiber?._debugOwner?.type?.name, path: source?.fileName ?? frame?.[1], line: source?.lineNumber ?? Number(frame?.[2]) };
}
const language = (file) => file.endsWith('.tsx') ? tsxLanguage : jsxLanguage;
const read = (s, n) => n ? s.slice(n.from, n.to) : '';
const opening = (node) => node.getChild('JSXOpenTag') ?? node.getChild('JSXSelfClosingTag');
function attrs(text, tag) {
    return new Map(tag.getChildren('JSXAttribute').map(a => [read(text, a.getChild('JSXIdentifier')), a]));
}
const literal = (s, n) => read(s, n?.getChild('JSXAttributeValue')).slice(1, -1);
const compact = (s) => s.replace(/\s+/g, ' ').trim();
// A string in a handler or an import is not an editable host element. Only
// consider actual intrinsic JSX tags in the project's existing allowlist.
export function jsxLocations(el, file, text) {
    const host = reactLocation(el);
    const hits = [];
    if (!host || !/\.[jt]sx$/.test(file))
        return hits;
    const path = host.path?.replace(/\\/g, '/');
    if (path && path !== file && !path.endsWith('/' + file))
        return hits;
    language(file).parser.parse(text).iterate({ enter(n) {
            if (n.name !== 'JSXElement')
                return;
            const tag = opening(n.node);
            if (!tag || read(text, tag.getChild('JSXBuiltin')) !== el.localName)
                return;
            const props = attrs(text, tag);
            const id = literal(text, props.get('id'));
            const classes = literal(text, props.get('className'));
            if (id && id !== el.id || classes && compact(classes) !== compact(el.className))
                return;
            const body = text.slice(tag.to, n.node.getChild('JSXCloseTag')?.from ?? n.to);
            const exact = compact(body) && compact(body) === compact(el.textContent ?? '');
            if (body && !/[{<&]/.test(body) && !exact)
                return;
            let rank = (id ? 16 : 0) + (classes ? 4 : 0) + (exact ? 8 : 0);
            if (path && text.slice(0, n.from).split('\n').length === host.line)
                rank += 32;
            for (let p = n.node.parent; p; p = p.parent) {
                if (!['FunctionDeclaration', 'VariableDeclaration', 'ClassDeclaration'].includes(p.name))
                    continue;
                if (host.owner && read(text, p.getChild('VariableDefinition')) === host.owner)
                    rank += 2;
                break;
            }
            if (rank)
                hits.push({ pos: n.from, end: n.to, rank, label: read(text, tag) });
        } });
    return hits.sort((a, b) => b.rank - a.rank);
}
const aliases = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly',
    crossorigin: 'crossOrigin', maxlength: 'maxLength', autofocus: 'autoFocus', autocomplete: 'autoComplete',
    rowspan: 'rowSpan', colspan: 'colSpan', contenteditable: 'contentEditable', srcset: 'srcSet', spellcheck: 'spellCheck' };
const prop = (name) => Object.prototype.hasOwnProperty.call(aliases, name) ? aliases[name] : name;
const quoted = (value) => '"' + value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;') + '"';
const escapeText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/{/g, '&#123;').replace(/}/g, '&#125;');
function unsupported(detail) {
    throw Error(detail + ' Edit the component source directly.');
}
function attribute(name, value) {
    const key = prop(name);
    if (key === 'style') {
        const style = document.implementation.createHTMLDocument('').createElement('div').style;
        style.cssText = value;
        const declarations = 'a{' + style.cssText + '}';
        const block = cssLanguage.parser.parse(declarations).topNode.firstChild?.getChild('Block');
        const entries = (block?.getChildren('Declaration') ?? []).map(decl => {
            const property = read(declarations, decl.firstChild);
            if (style.getPropertyPriority(property))
                unsupported('React inline styles do not support !important.');
            const name = property.startsWith('--') ? property : property.replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
            return JSON.stringify(name) + ': ' + JSON.stringify(style.getPropertyValue(property));
        });
        if (value.trim() && !entries.length)
            unsupported('Invalid inline style.');
        return 'style={{' + entries.join(', ') + '}}';
    }
    if (!/^[a-zA-Z][\w-]*$/.test(key) || /^(on|key$|ref$|children$|dangerouslysetinnerhtml$|style$)/i.test(key))
        unsupported('Cannot map ' + name + ' safely.');
    if (/^(disabled|required|hidden|multiple|readOnly|autoFocus|checked|selected|open|controls|loop|muted)$/.test(key))
        return key;
    return key + '=' + quoted(value);
}
function serialized(node) {
    if (node.nodeType === 3)
        return escapeText(node.textContent ?? '');
    if (node.nodeType !== 1)
        unsupported('Only elements and text can be inserted.');
    const el = node;
    if (el.namespaceURI !== 'http://www.w3.org/1999/xhtml' || !/^[a-z][\w-]*$/.test(el.localName))
        unsupported('Unsupported element.');
    const start = '<' + el.localName + [...el.attributes].map(a => ' ' + attribute(a.name, a.value)).join('');
    return el.childNodes.length ? start + '>' + [...el.childNodes].map(serialized).join('') + '</' + el.localName + '>' : start + ' />';
}
// Apply only changed ranges. In particular, a rendered button never contains
// its onClick function, key, ref, spread props or the original state variables.
export function rewriteJSX(file, original, before, after, values = []) {
    const edits = [];
    const tree = language(file).parser.parse(original);
    const root = tree.topNode.getChild('ExpressionStatement')?.getChild('JSXElement');
    if (!root || root.from !== 0 || root.to !== original.length)
        unsupported('Source no longer matches.');
    function visit(node, left, right) {
        const tag = opening(node);
        if (!tag || read(original, tag.getChild('JSXBuiltin')) !== left.localName || right.localName !== left.localName)
            unsupported('This node is generated by another component.');
        const props = attrs(original, tag);
        const added = [];
        for (const name of new Set([...left.getAttributeNames(), ...right.getAttributeNames()])) {
            const value = right.getAttribute(name);
            if (left.getAttribute(name) === value)
                continue;
            const attr = props.get(prop(name));
            const expression = attr?.getChild('JSXEscape');
            if (expression && name !== 'style' && value !== null && left.hasAttribute(name)) {
                values.push({ expression: read(original, expression).slice(1, -1).trim(), before: left.getAttribute(name), after: value });
                continue;
            }
            const object = expression?.getChild('ObjectExpression');
            const literalStyle = name === 'style' && object && !/\/\*|\/\//.test(read(original, object)) &&
                object.getChildren('Property').every(p => ['PropertyDefinition', 'String'].includes(p.firstChild?.name ?? '') &&
                    (p.lastChild?.name === 'String' || p.lastChild?.name === 'Number'));
            if (expression && !literalStyle || !attr && left.hasAttribute(name))
                unsupported(name + ' comes from a prop or expression.');
            if (attr)
                edits.push({ from: attr.from, to: attr.to, insert: value === null ? '' : attribute(name, value) });
            else if (value !== null)
                added.push(attribute(name, value));
        }
        if (added.length) {
            const end = tag.lastChild.from;
            edits.push({ from: end, to: end, insert: ' ' + added.join(' ') });
        }
        if (left.innerHTML === right.innerHTML)
            return;
        const close = node.getChild('JSXCloseTag');
        const end = close?.from ?? tag.to;
        const content = original.slice(tag.to, end);
        const a = [...left.childNodes], b = [...right.childNodes];
        const children = [];
        for (let child = tag.nextSibling; child && child.name !== 'JSXCloseTag'; child = child.nextSibling) {
            if (child.name === 'JSXText' && !compact(read(original, child)) && read(original, child).includes('\n'))
                continue;
            children.push(child);
        }
        const expressions = children.filter(c => c.name === 'JSXEscape');
        if (expressions.length === 1 && children.every(c => c.name === 'JSXText' || c.name === 'JSXEscape') &&
            !left.childElementCount && !right.childElementCount) {
            const expr = expressions[0];
            const prefix = original.slice(tag.to, expr.from), suffix = original.slice(expr.to, end);
            const prev = left.textContent, next = right.textContent;
            if ([prev, next].every(s => s.startsWith(prefix) && s.endsWith(suffix) && s.length >= prefix.length + suffix.length)) {
                values.push({ expression: read(original, expr).slice(1, -1).trim(),
                    before: prev.slice(prefix.length, prev.length - suffix.length), after: next.slice(prefix.length, next.length - suffix.length) });
                return;
            }
        }
        if (close && a.length === b.length && a.length === children.length && a.every((c, i) => c.nodeName === b[i].nodeName)) {
            children.forEach((child, i) => {
                if (a[i].isEqualNode(b[i]))
                    return;
                if (a[i].nodeType === 1 && child.name === 'JSXElement') {
                    visit(child, a[i], b[i]);
                }
                else if (a[i].nodeType === 3 && child.name === 'JSXText') {
                    edits.push({ from: child.from, to: child.to, insert: serialized(b[i]) });
                }
                else
                    unsupported('This content is computed.');
            });
            return;
        }
        // Adjacent text + expressions share one text node after HTML parsing.
        // Keep the dynamic middle intact when only a literal prefix/suffix changes.
        if (a.length === 1 && b.length === 1 && a[0].nodeType === 3 && b[0].nodeType === 3 && content.includes('{')) {
            const prev = left.textContent, next = right.textContent;
            for (const side of ['start', 'end']) {
                const child = side === 'start' ? children[0] : children.at(-1);
                if (child?.name !== 'JSXText')
                    continue;
                const literal = read(original, child);
                const fixed = side === 'start' ? prev.slice(literal.length) : prev.slice(0, -literal.length);
                if (!fixed || (side === 'start' ? !prev.startsWith(literal) || !next.endsWith(fixed) :
                    !prev.endsWith(literal) || !next.startsWith(fixed)))
                    continue;
                const replacement = side === 'start' ? next.slice(0, -fixed.length) : next.slice(fixed.length);
                edits.push({ from: child.from, to: child.to, insert: escapeText(replacement) });
                return;
            }
        }
        if (/{|<[A-Z]|<>/.test(content))
            unsupported('This change would replace a binding or component.');
        const insert = b.map(serialized).join('');
        if (close)
            edits.push({ from: tag.to, to: end, insert });
        else
            edits.push({ from: tag.lastChild.from, to: tag.to, insert: '>' + insert + '</' + left.localName + '>' });
    }
    visit(root, before, after);
    if (values.length && edits.length)
        unsupported('Edit record data separately from shared JSX.');
    let output = original;
    for (const edit of edits.sort((a, b) => b.from - a.from || b.to - a.to))
        output = output.slice(0, edit.from) + edit.insert + output.slice(edit.to);
    return output;
}
// Reverse direction: project literal JSX into inert HTML for the canvas.
// Never evaluate code or attach event attributes from a half-written draft.
export function jsxPreview(file, previous, next, el) {
    const parse = (s) => {
        const tree = language(file).parser.parse(s);
        let valid = true;
        tree.iterate({ enter(n) { if (n.type.isError)
                valid = false; } });
        const element = tree.topNode.getChild('ExpressionStatement')?.getChild('JSXElement');
        if (valid && element && !s.slice(element.to).trim())
            return element;
    };
    const old = parse(previous), current = parse(next);
    if (!current || !old)
        return;
    function project(node, live) {
        const tag = opening(node);
        const name = read(next, tag?.getChild('JSXBuiltin'));
        if (!tag || !name)
            unsupported('Not a host element.');
        let html = '<' + name;
        for (const [key, a] of attrs(next, tag)) {
            if (/^(on[A-Z]|key$|ref$|dangerouslySetInnerHTML$|children$)/.test(key))
                continue;
            const attr = Object.keys(aliases).find(k => aliases[k] === key) ?? key;
            if (a.getChild('JSXEscape')) {
                const value = live?.getAttribute(attr);
                if (value != null)
                    html += ' ' + attr + '=' + quoted(value);
            }
            else
                html += ' ' + attr + '="' + literal(next, a).replace(/"/g, '&quot;') + '"';
        }
        html += '>';
        if (/^(br|hr|img|input|area|base|col|embed|link|meta|param|source|track|wbr)$/.test(name))
            return html;
        let i = 0;
        for (let child = tag.nextSibling; child && child.name !== 'JSXCloseTag'; child = child.nextSibling) {
            if (child.name === 'JSXText') {
                html += read(next, child).replace(/[ \t]*\r?\n\s*/g, ' ').replace(/^\s+$/, '');
            }
            else if (child.name === 'JSXElement') {
                html += project(child, live?.children[i++]);
            }
            else
                unsupported('Dynamic child.');
        }
        return html + '</' + name + '>';
    }
    try {
        return project(current, el);
    }
    catch {
        return;
    }
}
//# sourceMappingURL=jsxMarkup.js.map