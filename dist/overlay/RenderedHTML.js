import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
import { EditorState } from '@codemirror/state';
import { EditorView, lineNumbers } from '@codemirror/view';
import { foldEffect, foldGutter, syntaxHighlighting } from '@codemirror/language';
import { html } from '@codemirror/lang-html';
import { Check, ChevronDown, Copy } from './StudioIcons.js';
// The running DOM includes generated content that may never occur in an
// HTML file. Keep it local and inert, separate from the writable buffer.
function markup(el) {
    const doc = el.ownerDocument.implementation.createHTMLDocument('');
    const root = doc.importNode(el, false);
    for (const child of el.childNodes) {
        if (child.nodeType === 1 && child.hasAttribute('data-design-ide'))
            continue;
        root.append(doc.importNode(child, true));
    }
    root.querySelectorAll('[data-design-ide],script,style,input[type=hidden],nextjs-portal').forEach(n => n.remove());
    for (const field of [root, ...root.querySelectorAll('input,textarea,[contenteditable]')]) {
        if (field.matches('input'))
            field.removeAttribute('value');
        if (field.matches('textarea,[contenteditable]'))
            field.textContent = '';
    }
    const raw = root.outerHTML;
    // Indent the display only. Copy retains the actual inline whitespace.
    const lines = [];
    const folds = [];
    let offset = 0;
    function print(node, indent) {
        const line = (value) => {
            const text = indent + value;
            lines.push(text);
            offset += text.length + 1;
        };
        if (!node.childElementCount || node.matches('pre,textarea') || indent.length > 48) {
            line(node.outerHTML);
            return;
        }
        const end = '</' + node.localName + '>';
        const empty = node.cloneNode(false);
        const open = empty.outerHTML.slice(0, -end.length);
        const start = offset;
        line(open);
        for (const child of node.childNodes) {
            if (child.nodeType === 1)
                print(child, indent + '  ');
            else if (child.nodeType === 3 && child.textContent?.trim()) {
                const text = doc.createElement('span');
                text.textContent = child.textContent.trim();
                line('  ' + text.innerHTML);
            }
            else if (child.nodeType === 8)
                line('  <!--' + child.textContent + '-->');
        }
        if (node.localName === 'svg')
            folds.push({ from: start + indent.length + 4, to: offset + indent.length });
        line(end);
    }
    if (raw.length > 64000)
        return { raw, display: raw, folds };
    print(root, '');
    return { raw, display: lines.join('\n'), folds };
}
export function RenderedHTML({ el, colors }) {
    const host = useRef(null);
    const view = useRef(null);
    const raw = useRef('');
    const [expanded, setExpanded] = useState(true);
    const [copied, setCopied] = useState(false);
    useLayoutEffect(() => {
        if (!expanded)
            return;
        const editor = new EditorView({ parent: host.current, extensions: [
                html(), syntaxHighlighting(colors), EditorView.theme({}, { dark: true }),
                EditorState.readOnly.of(true), EditorView.editable.of(false),
                EditorView.contentAttributes.of({ 'aria-label': 'Rendered HTML', 'aria-readonly': 'true', tabindex: '0' }),
                EditorView.lineWrapping, lineNumbers(), foldGutter()
            ] });
        view.current = editor;
        const refresh = () => {
            const next = markup(el);
            if (next.raw === raw.current && editor.state.doc.length)
                return;
            raw.current = next.raw;
            const top = editor.scrollDOM.scrollTop;
            editor.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: next.display },
                effects: next.folds.map(range => foldEffect.of(range)) });
            editor.scrollDOM.scrollTop = top;
        };
        refresh();
        let timer = 0;
        const observer = new MutationObserver(records => {
            if (timer || !records.some(({ target }) => {
                const node = target.nodeType === 1 ? target : target.parentElement;
                return node && !node.closest('[data-design-ide]');
            }))
                return;
            timer = window.setTimeout(() => { timer = 0; refresh(); }, 80);
        });
        observer.observe(el, { attributes: true, childList: true, subtree: true, characterData: true });
        return () => { observer.disconnect(); clearTimeout(timer); editor.destroy(); view.current = null; };
    }, [el, expanded, colors]);
    useLayoutEffect(() => {
        if (!copied)
            return;
        const timer = setTimeout(() => setCopied(false), 1400);
        return () => clearTimeout(timer);
    }, [copied]);
    return _jsxs("section", { className: "dide-markup", "aria-label": el === el.ownerDocument.body ? 'Page HTML' : 'Selected HTML', children: [_jsxs("div", { className: "dide-file-bar", children: [_jsxs("button", { "aria-expanded": expanded, onClick: () => setExpanded(!expanded), children: [_jsx(ChevronDown, { size: 14 }), "HTML ", _jsx("small", { children: "Rendered" })] }), _jsx("button", { "aria-label": copied ? 'HTML copied' : 'Copy HTML', title: "Copy rendered HTML", onClick: async () => {
                            try {
                                await navigator.clipboard.writeText(markup(el).raw);
                                setCopied(true);
                            }
                            catch {
                                const editor = view.current;
                                if (editor) {
                                    editor.dispatch({ selection: { anchor: 0, head: editor.state.doc.length } });
                                    editor.focus();
                                }
                            }
                        }, children: copied ? _jsx(Check, { size: 15 }) : _jsx(Copy, { size: 15 }) })] }), expanded && _jsx("div", { ref: host, className: "dide-code-host", onKeyDown: e => e.stopPropagation() })] });
}
//# sourceMappingURL=RenderedHTML.js.map