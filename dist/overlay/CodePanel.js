import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Decoration, EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection } from '@codemirror/view';
import { Compartment, EditorState, StateEffect, StateField, Transaction } from '@codemirror/state';
import { AgentMark } from './AgentMark.js';
import { RenderedHTML } from './RenderedHTML.js';
import { exactSource, jsxDraft, markupKey } from './markup.js';
import { reactLocation } from './jsxMarkup.js';
import { defaultKeymap, history, historyKeymap, indentWithTab, undo, redo } from '@codemirror/commands';
import { bracketMatching, syntaxHighlighting, HighlightStyle } from '@codemirror/language';
import { search, searchKeymap, openSearchPanel } from '@codemirror/search';
import { autocompletion, completionKeymap, closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { css } from '@codemirror/lang-css';
import { html } from '@codemirror/lang-html';
import { javascript } from '@codemirror/lang-javascript';
import { tags as t } from '@lezer/highlight';
import { localSelector, sourceLocation } from './sourceLocation.js';
import { Check, ChevronDown, Code, Copy, Eye, Pencil, RotateCcw, Save, Search, SlidersHorizontal } from './StudioIcons.js';
const colors = HighlightStyle.define([
    { tag: [t.keyword, t.modifier, t.tagName, t.bool], color: '#d3a4ff' },
    { tag: [t.propertyName, t.attributeName, t.definition(t.variableName)], color: '#93caff' },
    { tag: [t.string, t.className, t.attributeValue, t.special(t.name)], color: '#a4e7c1' },
    { tag: [t.number, t.unit, t.color, t.literal], color: '#ffcb93' },
    { tag: [t.comment, t.punctuation, t.bracket], color: '#929baa' },
    { tag: t.invalid, color: '#ff918f', textDecoration: 'underline' }
]);
const markEdit = StateEffect.define();
const access = new Compartment();
const edits = StateField.define({
    create: () => Decoration.none,
    update(previous, tr) {
        const mark = tr.effects.find(e => e.is(markEdit));
        if (!mark)
            return tr.docChanged ? Decoration.none : previous;
        const lines = new Map();
        for (const { from, to, removed } of mark.value) {
            for (let n = from; n <= Math.min(to, tr.newDoc.lines); n++)
                lines.set(n, !!removed);
        }
        return Decoration.set([...lines].map(([n, removed]) => Decoration.line({
            class: removed ? 'dide-line-removed' : 'dide-line-edit',
            attributes: { 'data-edit-line': String(n) }
        }).range(tr.newDoc.line(n).from)), true);
    },
    provide: field => EditorView.decorations.from(field)
});
function go(view, pos) {
    const at = Math.min(pos, view.state.doc.length);
    view.dispatch({ selection: { anchor: at }, effects: EditorView.scrollIntoView(at, { y: 'start', yMargin: 42 }) });
}
function Editor({ source, view, pos, jump, slice }) {
    const host = useRef(null);
    const current = useRef(source);
    current.current = source;
    const buffer = source.buffer;
    const writing = source.incoming;
    const wasWriting = useRef(false);
    useLayoutEffect(() => {
        const file = buffer.file;
        wasWriting.current = false;
        const editor = new EditorView({
            parent: host.current,
            doc: slice?.pretty ?? buffer.text,
            extensions: [
                access.of([]),
                file.endsWith('.css') ? css() : file.endsWith('.html') ? html() : javascript({ typescript: /\.tsx?$/.test(file), jsx: file.endsWith('x') }),
                EditorView.contentAttributes.of({ 'aria-label': 'Edit ' + file, spellcheck: 'false', autocapitalize: 'off' }),
                EditorView.theme({}, { dark: true }), syntaxHighlighting(colors), EditorView.lineWrapping,
                lineNumbers(), highlightActiveLineGutter(), highlightActiveLine(), bracketMatching(), drawSelection(), edits,
                history(), closeBrackets(), autocompletion({ activateOnTypingDelay: 180 }), search({ top: true }),
                keymap.of([{ key: 'Mod-s', preventDefault: true, run: () => { void current.current.save(); return true; } },
                    { key: 'Ctrl-s', preventDefault: true, run: () => { void current.current.save(); return true; } },
                    { key: 'Ctrl-z', run: undo, shift: redo }, { key: 'Ctrl-y', run: redo },
                    ...completionKeymap, ...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, ...searchKeymap, indentWithTab]),
                EditorView.updateListener.of(update => {
                    if (update.docChanged && !update.transactions.some(t => t.effects.some(e => e.is(markEdit)))) {
                        const value = update.state.doc.toString();
                        current.current.change(!slice ? value : value === slice.pretty ? slice.before : slice.prefix + value + slice.suffix);
                    }
                }),
            ]
        });
        view.current = editor;
        return () => { editor.destroy(); view.current = null; };
    }, [source.generation, buffer.file, slice?.id]);
    // Saving (especially auto-save) must not move the caret back to the match.
    useLayoutEffect(() => { if (view.current && !source.highlight && !writing && (!source.dirty || slice))
        go(view.current, slice ? 0 : pos); }, [source.generation, jump, slice?.id]);
    useLayoutEffect(() => {
        const editor = view.current;
        const edit = slice ? undefined : source.highlight;
        if (!editor)
            return;
        if (!edit && !writing && !wasWriting.current) {
            editor.dispatch({ effects: markEdit.of([]) });
            return;
        }
        const state = editor.state;
        const text = writing?.text ?? edit?.text ?? buffer.text;
        const doc = state.toText(text);
        const at = writing ? text.slice(0, writing.cursor).replace(/\r\n?/g, '\n').length : doc.line(Math.min(edit?.line ?? 1, doc.lines)).from;
        const line = doc.lineAt(at).number;
        // Preserve the syntax tree and scroll position between token deltas.
        const before = state.doc.toString(), after = doc.toString();
        let start = 0, end = 0;
        while (start < Math.min(before.length, after.length) && before[start] === after[start])
            start++;
        while (end < Math.min(before.length, after.length) - start && before.at(-end - 1) === after.at(-end - 1))
            end++;
        const effects = [markEdit.of(writing ? [{ from: line, to: line }] : edit?.ranges ?? [])];
        if (!!writing !== wasWriting.current)
            effects.push(access.reconfigure(writing ?
                [EditorState.readOnly.of(true), EditorView.editable.of(false)] : []));
        if (writing || edit)
            effects.push(EditorView.scrollIntoView(at, { y: wasWriting.current ? 'nearest' : 'center', yMargin: 75 }));
        wasWriting.current = !!writing;
        editor.dispatch({
            changes: before === after ? undefined : { from: start, to: before.length - end, insert: after.slice(start, after.length - end) },
            selection: { anchor: at },
            effects,
            annotations: Transaction.addToHistory.of(false)
        });
    }, [source.highlight, source.generation, writing, slice?.id]);
    return _jsx("div", { ref: host, className: "dide-code-host", "data-writing": !!writing, onKeyDown: e => e.stopPropagation(), onPointerDown: () => { if (source.running)
            source.pause(); }, onWheel: () => { if (source.running)
            source.pause(); } });
}
// The replay uses the same read-only delta renderer as live agent writes,
// without ever connecting a project or touching the user's undo history.
export function ReplayEditor({ file, text, cursor, pause }) {
    const view = useRef(null);
    const incoming = useMemo(() => ({ file, text, cursor, before: '', files: [file] }), [file, text, cursor]);
    return _jsx(Editor, { view: view, pos: 0, jump: file, source: {
            incoming, buffer: { file, text, before: '', preview: '' }, generation: 0, highlight: undefined,
            dirty: false, running: true, pause, change: () => { }, save: async () => undefined
        } });
}
export function CodePanel({ source, el, page, selector, original, compare, session, refreshHTML }) {
    const { files, buffer, busy, dirty, saved, error, css, open, save } = source;
    const view = useRef(null);
    const [match, setMatch] = useState(0);
    const [copied, setCopied] = useState(false);
    const [confirm, setConfirm] = useState();
    const width = el?.ownerDocument.defaultView?.innerWidth;
    // Freeze coordinates while typing. When returning from Styles, derive the
    // slice from the live document (including any newly inserted rule).
    const initial = useMemo(() => buffer?.text, [selector, el, source.generation, buffer?.file, width]);
    const hits = useMemo(() => buffer && el && initial ? sourceLocation(el, buffer.file, initial) : [], [selector, el, initial, buffer?.file, width]);
    useLayoutEffect(() => { setMatch(0); setConfirm(undefined); }, [selector, source.generation]);
    const location = hits[match] ?? hits[0];
    const [full, setFull] = useState(false);
    const [fragment, setFragment] = useState();
    const [formatError, setFormatError] = useState('');
    const [formatting, setFormatting] = useState(false);
    const id = JSON.stringify([selector, buffer?.file, source.generation, match]);
    const canFocus = !!location?.end && !source.incoming && !source.highlight && (!source.running || source.paused || dirty) && (css || !source.auto);
    const slice = canFocus && !full && fragment?.id === id ? fragment : undefined;
    useLayoutEffect(() => { setFull(false); setFormatError(''); setFragment(undefined); }, [id]);
    useEffect(() => {
        if (!canFocus || full || !buffer || !location?.end || buffer.issue || busy || slice || initial !== buffer.text)
            return;
        let cancelled = false;
        const target = el && location.selector && localSelector(el, selector, location.selector);
        const local = !!target && target !== location.selector;
        // Keep the original shared rule intact. Insert the override inside the
        // same @media/@layer, only after the first actual edit.
        const prefix = local ? buffer.text.slice(0, location.end) + '\n' : buffer.text.slice(0, location.pos);
        const suffix = buffer.text.slice(location.end);
        const raw = local ? target + ' ' + buffer.text.slice(location.block, location.end) : buffer.text.slice(location.pos, location.end);
        const apply = (text) => {
            if (!cancelled)
                setFragment({ id, prefix, suffix, before: buffer.text, local, pretty: text.trim().replace(/\r\n?/g, '\n') });
        };
        // A standalone JSX expression formats as a statement (trailing ";"),
        // which would corrupt a nested JSX child or a parenthesized return.
        if (/\.[jt]sx$/.test(buffer.file))
            apply(raw);
        else
            void source.format(buffer.file, raw).then(apply, () => apply(raw));
        return () => { cancelled = true; };
    }, [canFocus, full, buffer, initial, busy, id, slice, source.format, location]);
    const formatFile = async () => {
        const editor = view.current;
        if (!editor || !buffer)
            return;
        const doc = editor.state.doc;
        setFormatting(true);
        setFormatError('');
        try {
            const formatted = await source.format(buffer.file, doc.toString());
            const next = slice && /\.[jt]sx$/.test(buffer.file) ? formatted.trimEnd().replace(/;$/, '') : slice ? formatted.trimEnd() : formatted;
            if (view.current !== editor || editor.state.doc !== doc)
                return;
            if (next !== doc.toString())
                editor.dispatch({ changes: { from: 0, to: doc.length, insert: next },
                    selection: { anchor: Math.min(editor.state.selection.main.head, next.length) } });
        }
        catch (e) {
            setFormatError(e.message);
        }
        finally {
            setFormatting(false);
        }
    };
    const located = useRef();
    useLayoutEffect(() => {
        if (!el || !source.matches.length || source.finding || busy || source.incoming ||
            (!source.paused && (source.running || source.latest || source.pending)) || located.current === el)
            return;
        located.current = el;
        if (dirty)
            return;
        const file = source.matches.find(f => f.endsWith('.css')) ?? source.matches[0];
        if (file.endsWith('.html') && css)
            return;
        if (!source.matches.includes(buffer?.file ?? '') || source.highlight)
            void open(file);
        else if (view.current && location)
            go(view.current, location.pos);
    }, [el, source.matches, source.finding, busy, source.running, source.paused]);
    const reset = (file) => {
        source.pause();
        void open(files.length ? file : undefined, source.touched.find(edit => edit.file === file));
    };
    const pendingRule = useRef(false);
    useLayoutEffect(() => {
        if (pendingRule.current && !slice) {
            pendingRule.current = false;
            addRule();
        }
    }, [slice]);
    const addRule = () => {
        const editor = view.current;
        if (!editor || !el || slice)
            return;
        const from = editor.state.doc.length;
        const match = location?.selector;
        // Don't widen a one-element edit to every instance of a shared class.
        const target = localSelector(el, selector, match);
        const rule = [target + ' {', '  ', '}'].join('\n');
        const prefix = from ? editor.state.doc.lineAt(from).text ? '\n\n' : '\n' : '';
        const media = location?.media;
        const text = prefix + (media ? '@media ' + media + ' {\n  ' + rule.replace(/\n/g, '\n  ') + '\n}' : rule);
        const cursor = text.indexOf(media ? '\n  }' : '\n}');
        editor.dispatch({ changes: { from, insert: text }, selection: { anchor: from + cursor }, scrollIntoView: true });
        editor.focus();
    };
    const inspecting = !source.running || source.paused;
    const target = el ?? (!selector && page?.body);
    const key = target ? markupKey(target) : '';
    const draft = session.drafts.get(key);
    const [savedHTML, setSavedHTML] = useState('');
    useEffect(() => { setSavedHTML(''); }, [key, session]);
    const file = useMemo(() => draft?.source ?? (target ? exactSource(target, source.htmlMatch, draft?.before) : undefined), [target, source.htmlMatch, draft]);
    const jsx = useMemo(() => target ? jsxDraft(target, file, draft) : undefined, [target, file, draft?.text, draft?.issue]);
    const destination = jsx?.source ?? file;
    const component = !!el && !!reactLocation(el) && !file && !source.finding;
    const warning = jsx?.issue || (draft && component ? 'No unique JSX source. Select an enabled component or edit its file directly.' : '');
    const blocked = busy || !!draft?.busy || !!draft?.issue || !!warning || source.finding || !!(dirty && jsx?.source?.file === buffer?.file);
    const saveHTML = async () => {
        if (!draft || blocked || (file && dirty && buffer?.file === file.file))
            return;
        const pending = session.save(key, destination, source.saveHTML, jsx);
        refreshHTML();
        if (await pending) {
            setSavedHTML(key);
            if (jsx?.record)
                source.refreshTrace();
        }
        refreshHTML();
    };
    const sameFile = !!file && file.file === buffer?.file;
    const showJSX = !!file && !jsx?.record && (sameFile || !!jsx?.source && !dirty) && !!draft && /\.[jt]sx$/.test(file.file);
    const snippet = showJSX ? jsx?.code ?? file.before.slice(file.from, file.to) : '';
    const markup = inspecting && target && !(dirty && (sameFile || buffer?.file.endsWith('.html'))) &&
        _jsx(RenderedHTML, { el: target, colors: colors, session: session, target: key, file: file, changes: jsx?.record?.changes, warning: warning, destination: source.finding ? 'Locating…' : component ? 'Preview only' : jsx?.record ? jsx.label : jsx?.source?.file.split('/').at(-1), refresh: () => { setSavedHTML(''); refreshHTML(); }, save: saveHTML, saved: savedHTML === key, disabled: blocked });
    if (!buffer)
        return _jsxs(_Fragment, { children: [markup, _jsxs("div", { role: "status", className: "dide-code-message", children: [error || 'Opening source…', error && _jsx("button", { onClick: () => open(), children: "Retry" })] })] });
    const issue = error || buffer.issue || formatError;
    const label = source.incoming ? 'Not yet saved' : busy || draft?.busy ? 'Working…' : draft?.issue ? 'Check HTML' :
        draft?.error ? 'Save failed' : warning ? 'Preview only' : draft || source.jsxLive ? 'Live preview' : dirty ? (css ? original ? 'Original' : 'Live preview' : 'Unsaved') :
            saved || (key && savedHTML === key) ? 'Saved' : 'In sync';
    const saveChanges = async () => {
        if (dirty && await save() === undefined)
            return;
        if (draft)
            await saveHTML();
    };
    const active = source.pending ?? source.latest;
    const line = source.pending ? source.pending.text.slice(0, source.pending.cursor).split('\n').length : source.latest?.line;
    return _jsxs("section", { className: "dide-code-panel", "aria-label": "Source editor", children: [markup, inspecting && el && (source.matches.length > 1 || !source.matches.includes(buffer.file)) && _jsxs("div", { className: "dide-match-files", children: [source.matches.map(file => _jsxs("button", { title: file, disabled: busy || !!draft && file.endsWith('.html'), "aria-pressed": file === buffer.file, onClick: () => {
                            source.pause();
                            if (file === buffer.file && view.current && location)
                                go(view.current, slice ? 0 : location.pos);
                            else if (dirty)
                                setConfirm(file);
                            else
                                void open(file);
                        }, children: [file.endsWith('.css') ? 'CSS' : file.endsWith('.html') ? 'HTML' : 'Code', " \u00B7 ", file.split('/').at(-1)] }, file)), !source.matches.length && _jsx("small", { children: source.finding ? 'Finding source…' : 'No direct source match. Browse files below.' })] }), showJSX && destination ? _jsxs("small", { children: [jsx?.label ?? 'Preview', " \u00B7 ", destination.file, ":", destination.before.slice(0, destination.from).split('\n').length] }) : !source.incoming && _jsxs("div", { className: "dide-code-scope", children: [canFocus && _jsxs("div", { className: "dide-btn-row", children: [_jsx("button", { "aria-pressed": !!slice, disabled: dirty && !slice && initial !== buffer.text, onClick: () => setFull(false), children: "Selection" }), _jsx("button", { "aria-pressed": !slice, onClick: () => { setFull(true); setFragment(undefined); }, children: "Full file" })] }), _jsxs("button", { disabled: busy || formatting || (!css && source.auto) || source.running || !!buffer.issue, onClick: formatFile, title: "Format the visible code in the editor", children: [_jsx(SlidersHorizontal, { size: 14 }), formatting ? 'Formatting…' : 'Format'] })] }), _jsxs("div", { className: "dide-code-box", children: [_jsxs("div", { className: "dide-file-bar", children: [css && !showJSX ? _jsx("strong", { children: "CSS" }) : _jsx(Code, { size: 16 }), files.length ? _jsxs("label", { children: [_jsxs("select", { "aria-label": "Project file", disabled: busy || !!draft, value: showJSX ? destination?.file : buffer.file, onChange: e => dirty ? setConfirm(e.target.value) : reset(e.target.value), children: [source.touched.length > 0 && _jsx("optgroup", { label: "Edited by Codex", children: source.touched.map(({ file, line }) => _jsxs("option", { value: file, children: [file, " \u00B7 ", line] }, file)) }), files.filter(file => !source.touched.some(edit => edit.file === file)).map(file => _jsx("option", { children: file }, file))] }), _jsx(ChevronDown, { size: 13 })] }) : _jsx("b", { children: "Local CSS" }), dirty && _jsx("i", { title: "Unsaved changes" }), !showJSX && _jsx("button", { "aria-label": "Search code", title: "Search code", onClick: () => { source.pause(); if (view.current)
                                    openSearchPanel(view.current); }, children: _jsx(Search, { size: 15 }) }), _jsx("button", { "aria-label": "Copy source", title: "Copy source", onClick: async () => {
                                    try {
                                        await navigator.clipboard.writeText(showJSX ? snippet : view.current?.state.doc.toString() ?? buffer.text);
                                        setCopied(true);
                                        setTimeout(() => setCopied(false), 1500);
                                    }
                                    catch {
                                        view.current?.dispatch({ selection: { anchor: 0, head: view.current.state.doc.length } });
                                        view.current?.focus();
                                    }
                                }, children: copied ? _jsx(Check, { size: 15 }) : _jsx(Copy, { size: 15 }) })] }), active && _jsxs("div", { className: "dide-follow", "data-active": source.running && !source.paused, children: [_jsx(AgentMark, { provider: "codex", size: 15 }), _jsx("span", { children: source.paused ? 'Paused' : source.incoming ? 'Writing' : source.running ? 'Following' : 'Last edit' }), _jsxs("code", { title: active.file, children: [source.paused ? active.file + ':' : '', "L", line] }), source.paused ?
                                _jsx("button", { disabled: dirty || busy, title: dirty ? 'Save or discard your draft to follow' : active.file, onClick: source.resume, children: source.running ? 'Resume' : 'Jump to edit' }) :
                                source.running ? _jsx("button", { onClick: source.pause, children: "Pause" }) :
                                    _jsxs("small", { children: [source.touched.length, " file", source.touched.length === 1 ? '' : 's'] })] }), slice?.local && _jsx("small", { className: "dide-local-note", children: "Edits add a rule for this element only." }), showJSX ? _jsx(ReplayEditor, { file: destination.file, text: snippet, cursor: snippet.length, pause: () => { } }) :
                        draft && (sameFile || buffer.file.endsWith('.html')) ?
                            _jsx("p", { className: "dide-code-message", children: "Save or discard the HTML above to edit the full file." }) :
                            _jsx(Editor, { source: source, view: view, pos: location?.pos ?? 0, jump: selector + ':' + match, slice: slice }), _jsxs("div", { className: "dide-code-nav", children: [hits.length > 0 ? _jsxs("label", { children: [_jsx("select", { "aria-label": "Jump to matching rule", value: match, onChange: event => {
                                            source.pause();
                                            const index = +event.target.value;
                                            setMatch(index);
                                            if (view.current && !slice)
                                                go(view.current, hits[index].pos);
                                        }, children: hits.map((hit, index) => _jsx("option", { value: index, children: hit.label }, index)) }), _jsx(ChevronDown, { size: 13 })] }) : _jsx("small", { children: css ? 'No matching rule' : 'File start' }), css && el && _jsxs("button", { disabled: !!issue || busy || !!source.incoming, onClick: () => {
                                    if (!slice)
                                        return addRule();
                                    setFull(true);
                                    setFragment(undefined);
                                    pendingRule.current = true;
                                }, children: [_jsx(Pencil, { size: 13 }), "Add rule"] })] })] }), issue && _jsx("p", { className: "dide-code-message", role: "alert", children: issue }), confirm !== undefined ? _jsxs("div", { className: "dide-code-confirm", children: [_jsx("span", { children: "Discard changes?" }), _jsx("button", { onClick: () => setConfirm(undefined), children: "Keep" }), _jsx("button", { onClick: () => reset(confirm), children: "Discard" })] }) : _jsxs("div", { className: "dide-code-tools", children: [_jsx("span", { role: "status", "data-live": label === 'Live preview' && !issue, children: label }), css && dirty && _jsx("button", { title: "Compare with original", "aria-label": "Compare with original", "aria-pressed": original, onClick: () => compare(!original), children: _jsx(Eye, { size: 16 }) }), _jsx("button", { disabled: busy, "aria-label": "Reload file", title: "Reload file", onClick: () => dirty ? setConfirm(buffer.file) : reset(buffer.file), children: _jsx(RotateCcw, { size: 15 }) }), (files.length > 0 || draft) && _jsxs("button", { className: "dide-btn", disabled: busy || (!dirty && !draft) || !!(dirty && buffer.issue) || !!(draft && blocked), title: draft && dirty ? 'Save both changes' : jsx?.record ? 'Save ' + jsx.label : draft ? 'Save HTML' : 'Save file (⌘/Ctrl S)', onClick: saveChanges, children: [_jsx(Save, { size: 15 }), draft && dirty ? 'Save both' : jsx?.record ? 'Save record' : 'Save'] })] }), !files.length && _jsx("small", { children: "CSS preview only. Enable liveSources in the Vite plugin to edit project files." }), !css && !showJSX && _jsxs("label", { className: "dide-auto-save", children: [_jsx("input", { type: "checkbox", checked: source.auto, onChange: e => source.setAuto(e.target.checked) }), " Auto-save to project after typing"] })] });
}
//# sourceMappingURL=CodePanel.js.map