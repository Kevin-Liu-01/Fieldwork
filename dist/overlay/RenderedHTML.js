import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
import { EditorState, Transaction } from '@codemirror/state';
import { EditorView, keymap, lineNumbers } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab, undo, redo } from '@codemirror/commands';
import { foldEffect, foldGutter, syntaxHighlighting } from '@codemirror/language';
import { html } from '@codemirror/lang-html';
import { Check, ChevronDown, Copy, RotateCcw, Save } from './StudioIcons.js';
import { markup } from './markup.js';
export function RenderedHTML(props) {
    const { el, colors, session, target, file, refresh, save, saved, disabled } = props;
    const draft = session.drafts.get(target);
    const host = useRef(null);
    const view = useRef(null);
    const latest = useRef(props);
    latest.current = props;
    const [expanded, setExpanded] = useState(true);
    const [copied, setCopied] = useState(false);
    useLayoutEffect(() => {
        if (!expanded)
            return;
        const persist = () => { void latest.current.save(); return true; };
        const initial = session.drafts.get(target)?.text ?? markup(el);
        const editor = new EditorView({ parent: host.current, doc: initial, extensions: [
                html(), syntaxHighlighting(colors), EditorView.theme({}, { dark: true }),
                EditorView.contentAttributes.of({ 'aria-label': 'Rendered HTML', spellcheck: 'false', autocapitalize: 'off' }),
                EditorView.lineWrapping, lineNumbers(), foldGutter(), history(),
                keymap.of([{ key: 'Mod-s', preventDefault: true, run: persist }, { key: 'Ctrl-s', preventDefault: true, run: persist },
                    { key: 'Ctrl-z', run: undo, shift: redo }, { key: 'Ctrl-y', run: redo }, ...defaultKeymap, ...historyKeymap, indentWithTab]),
                EditorView.updateListener.of(update => {
                    if (!update.docChanged || update.transactions.some(t => t.annotation(Transaction.addToHistory) === false))
                        return;
                    const current = latest.current;
                    session.change(el, update.state.doc.toString(), update.startState.doc.toString(), current.file);
                    current.refresh();
                }),
                EditorState.transactionFilter.of(tr => tr.docChanged && session.drafts.get(target)?.busy ? [] : tr)
            ] });
        view.current = editor;
        const folds = Array.from(initial.matchAll(/<svg\b[\s\S]*?<\/svg>/gi), m => foldEffect.of({ from: m.index + 4, to: m.index + m[0].length - 6 }));
        if (folds.length)
            editor.dispatch({ effects: folds });
        const sync = () => {
            if (session.drafts.has(target))
                return;
            const next = markup(el);
            if (next !== editor.state.doc.toString())
                editor.dispatch({
                    changes: { from: 0, to: editor.state.doc.length, insert: next }, annotations: Transaction.addToHistory.of(false)
                });
        };
        let timer = 0;
        const observer = new MutationObserver(records => {
            if (timer || !records.some(({ target }) => {
                const node = target.nodeType === 1 ? target : target.parentElement;
                return node && !node.closest('[data-design-ide]');
            }))
                return;
            timer = window.setTimeout(() => { timer = 0; sync(); }, 80);
        });
        observer.observe(el, { attributes: true, childList: true, subtree: true, characterData: true });
        return () => { observer.disconnect(); clearTimeout(timer); editor.destroy(); view.current = null; };
    }, [el, expanded, colors, session, target]);
    useLayoutEffect(() => {
        if (!copied)
            return;
        const timer = setTimeout(() => setCopied(false), 1400);
        return () => clearTimeout(timer);
    }, [copied]);
    const destination = props.destination ?? file?.file.split('/').at(-1) ?? 'Browser';
    const action = props.changes ? 'Save record' : 'Save HTML';
    const record = file?.binding && 'record' in file.binding ? file.binding.record : undefined;
    return _jsxs("section", { className: "dide-markup", "aria-label": el === el.ownerDocument.body ? 'Page HTML' : 'Selected HTML', children: [_jsxs("div", { className: "dide-file-bar", children: [_jsxs("button", { "aria-expanded": expanded, "aria-label": "HTML Rendered", onClick: () => setExpanded(!expanded), children: [_jsx(ChevronDown, { size: 14 }), "HTML"] }), draft && _jsx("i", { title: "Unsaved HTML" }), _jsx("small", { role: "status", title: props.destination ?? file?.file ?? 'Saved only in this browser', children: draft?.busy ? 'Saving…' : saved ? 'Saved' : destination }), draft && _jsx("button", { disabled: draft.busy, "aria-label": "Discard HTML changes", title: "Discard HTML changes", onClick: () => {
                            if (view.current)
                                view.current.dispatch({ changes: { from: 0, to: view.current.state.doc.length, insert: draft.before } });
                            else {
                                session.change(el, draft.before, draft.before);
                                refresh();
                            }
                        }, children: _jsx(RotateCcw, { size: 15 }) }), _jsx("button", { "aria-label": copied ? 'HTML copied' : 'Copy HTML', title: "Copy HTML", onClick: async () => {
                            try {
                                await navigator.clipboard.writeText(draft?.text ?? markup(el));
                                setCopied(true);
                            }
                            catch {
                                const editor = view.current;
                                if (editor) {
                                    editor.dispatch({ selection: { anchor: 0, head: editor.state.doc.length } });
                                    editor.focus();
                                }
                            }
                        }, children: copied ? _jsx(Check, { size: 15 }) : _jsx(Copy, { size: 15 }) }), _jsxs("button", { className: "dide-save-html", "aria-label": action, disabled: !draft || disabled, title: action + ' · ' + destination + ' (⌘/Ctrl S)', onClick: save, children: [_jsx(Save, { size: 14 }), "Save"] })] }), expanded && _jsx("div", { ref: host, className: "dide-code-host", onKeyDown: e => e.stopPropagation() }), record && (!draft || props.changes) && _jsxs("div", { className: "dide-record", "aria-label": "Data source", children: [file?.binding && 'endpoint' in file.binding && _jsxs("div", { children: ["PATCH ", file.binding.endpoint] }), file?.binding && 'action' in file.binding && _jsxs("div", { children: ["Server Action \u00B7 ", file.binding.action] }), props.changes ? Object.entries(props.changes).map(([field, value]) => _jsxs("div", { children: [_jsxs("code", { children: [destination, ".", field] }), " \u2192 ", JSON.stringify(value)] }, field)) : _jsxs(_Fragment, { children: ["Record \u00B7 ", _jsxs("code", { children: [record.name, "[", record.id, "]"] })] })] }), (draft?.issue || draft?.error || props.warning) && _jsx("p", { role: "alert", className: "dide-code-message", children: draft?.issue || draft?.error || props.warning })] });
}
//# sourceMappingURL=RenderedHTML.js.map