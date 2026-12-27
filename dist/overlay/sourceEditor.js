import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { selectionDraft } from './cssDraft.js';
import { cssLanguage } from '@codemirror/lang-css';
import { sourceLocation } from './sourceLocation.js';
import { jsxLocations, jsxPreview, reactLocation } from './jsxMarkup.js';
import { instanceKey, traceValues } from './valueTrace.js';
import { recordEdit } from './recordEdit.js';
import { automaticEdit } from './automaticEdit.js';
import { actionSource } from './actionSource.js';
import { markup, preview as previewElement } from './markup.js';
async function projectRequest(base, payload, signal) {
    const res = await fetch(base + '/api/inspect', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal });
    const data = await res.json();
    if (!res.ok)
        throw Error(data.error || 'Source unavailable.');
    return data;
}
export function checkCSS(text) {
    let issue = '';
    cssLanguage.parser.parse(text).iterate({ enter(node) {
            if (!issue && node.type.isError)
                issue = 'Check CSS on line ' + text.slice(0, node.from).split('\n').length;
        } });
    return issue;
}
function linkFor(page, file) {
    return [...page.querySelectorAll('link[rel="stylesheet"],style[data-vite-dev-id]')].find(node => {
        const path = 'href' in node ? new URL(node.href).pathname : node.dataset.viteDevId;
        return path?.endsWith('/' + file);
    });
}
// A disk write can finish well before Vite has swapped the linked sheet.
// Watch before saving so a fast HMR update cannot race the HTTP response.
function nextStylesheet(page, file) {
    const original = linkFor(page, file);
    if (!original)
        return;
    const swapped = new Promise(resolve => {
        const finish = (changed) => {
            clearTimeout(timeout);
            observer.disconnect();
            resolve(changed);
        };
        const observer = new MutationObserver(records => {
            if (!original.isConnected || records.some(r => r.target === original))
                finish(true);
        });
        const timeout = setTimeout(() => finish(false), 500);
        observer.observe(page.head, { childList: true, subtree: true });
    });
    // A symlinked Vite root can miss the filesystem event. After a confirmed
    // write, refresh just the linked stylesheet before lifting the preview.
    return async () => {
        if (await swapped || !original.isConnected || !('href' in original))
            return;
        const url = new URL(original.href);
        if (url.origin !== page.location.origin)
            return;
        url.searchParams.set('t', String(Date.now()));
        await new Promise(resolve => {
            const fresh = original.cloneNode(false);
            const finish = (ok) => {
                clearTimeout(timer);
                fresh.onload = fresh.onerror = null;
                if (ok && original.isConnected)
                    original.remove();
                else
                    fresh.remove();
                resolve();
            };
            const timer = setTimeout(() => finish(false), 1800);
            fresh.onload = () => finish(true);
            fresh.onerror = () => finish(false);
            fresh.href = url.href;
            original.after(fresh);
        });
    };
}
const recoveryKey = (base) => 'design-ide:reload:' + base + location.pathname;
export function recoverEditor(base) {
    try {
        const key = recoveryKey(base);
        const item = JSON.parse(sessionStorage.getItem(key) || 'null');
        sessionStorage.removeItem(key);
        if (item && Date.now() - item.time < 60000 && Array.isArray(item.files) && typeof item.file === 'string'
            && performance.getEntriesByType('navigation').some(e => e.type === 'reload'))
            return item;
    }
    catch { /* Storage may be blocked. */ }
}
export function useSourceEditor(base, page, enabled, compare, selected, running, recovery, styles = false, selector = '', compareSelection = false, request = projectRequest, beforeEdit) {
    const [files, setFiles] = useState(recovery?.files ?? []);
    const [buffer, setBuffer] = useState(recovery?.draft);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [saved, setSaved] = useState(false);
    const [auto, setAuto] = useState(false);
    const [generation, setGeneration] = useState(0);
    const [revision, setRevision] = useState(0);
    const [paused, setPaused] = useState(false);
    const [latest, setLatest] = useState(recovery?.edit);
    const [highlight, setHighlight] = useState();
    const [touched, setTouched] = useState(recovery?.edit ? [recovery.edit] : []);
    const [pending, setPending] = useState();
    const [result, setResult] = useState();
    const [traceRevision, retrace] = useState(0);
    const matches = result?.element === selected ? result.files : [];
    const finding = !!selected && enabled && (!running || paused) && result?.element !== selected;
    const stream = useRef();
    const frame = useRef(0);
    useEffect(() => () => cancelAnimationFrame(frame.current), []);
    const clearStream = () => {
        cancelAnimationFrame(frame.current);
        frame.current = 0;
        stream.current = undefined;
        setPending(undefined);
    };
    const typing = useRef(!!recovery?.draft);
    const hold = useRef(false);
    const writing = useRef(false);
    const serial = useRef(0);
    const dirty = !!buffer && buffer.before !== buffer.text;
    const projection = useRef();
    const [jsxLive, setJsxLive] = useState(false);
    const htmlMatch = result?.element === selected ? result.html : undefined;
    useLayoutEffect(() => {
        const restore = () => {
            const last = projection.current;
            projection.current = undefined;
            if (last && last.el.isConnected && markup(last.el) === last.last) {
                try {
                    previewElement(last.el, last.original);
                }
                catch { /* The host may have remounted. */ }
            }
        };
        if (projection.current?.el !== selected)
            restore();
        if (!dirty || !selected || !htmlMatch || !buffer || !/\.[jt]sx$/.test(buffer.file) ||
            buffer.file !== htmlMatch.file || buffer.before !== htmlMatch.before || compare) {
            restore();
            setJsxLive(false);
            return;
        }
        const { before, from, to, file } = htmlMatch;
        const tail = before.slice(to);
        if (!buffer.text.startsWith(before.slice(0, from)) || !buffer.text.endsWith(tail)) {
            setJsxLive(false);
            return;
        }
        const next = jsxPreview(file, before.slice(from, to), buffer.text.slice(from, buffer.text.length - tail.length), selected);
        if (!next) {
            setJsxLive(false);
            return;
        }
        try {
            const original = projection.current?.original ?? markup(selected);
            previewElement(selected, next);
            projection.current = { el: selected, original, last: markup(selected) };
            setJsxLive(true);
        }
        catch {
            setJsxLive(false);
        }
    }, [buffer, dirty, selected, htmlMatch, compare]);
    const format = useCallback(async (file, text) => (await request(base, { action: 'format', file, text })).text, [base]);
    const css = buffer?.file.endsWith('.css');
    const width = page.defaultView?.innerWidth;
    const selection = useMemo(() => selected && selector && css && buffer && styles && !buffer.issue
        ? selectionDraft(selected, selector, buffer.text, buffer.before) : undefined, [selected, selector, buffer, styles, width, css]);
    const compareRule = compareSelection ? selection?.reset : undefined;
    const pause = () => {
        hold.current = true;
        setPaused(true);
    };
    const allowed = () => !typing.current && !dirty && !writing.current && !hold.current;
    const display = (draft) => {
        if (allowed()) {
            serial.current++;
            setBuffer(prev => prev?.file === draft.file && prev.before === draft.before ? prev :
                { file: draft.file, text: draft.before, before: draft.before, preview: draft.before });
            setFiles(draft.files);
            setBusy(false);
            setError('');
            setSaved(false);
            setAuto(false);
            setHighlight(undefined);
        }
        else
            pause();
        setPending(draft);
    };
    const write = (draft) => {
        if (!draft) {
            clearStream();
            return false;
        }
        const first = !stream.current && !latest;
        stream.current = draft;
        if (!frame.current)
            frame.current = requestAnimationFrame(() => {
                frame.current = 0;
                if (stream.current)
                    display(stream.current);
            });
        return first && allowed();
    };
    const append = (added) => {
        const draft = stream.current;
        if (!draft)
            return;
        const { cursor, text } = draft;
        write({ ...draft, cursor: cursor + added.length, text: text.slice(0, cursor) + added + text.slice(cursor) });
    };
    const begin = () => {
        clearStream();
        setLatest(undefined);
        setHighlight(undefined);
        setTouched([]);
        hold.current = typing.current || dirty || writing.current;
        setPaused(hold.current);
    };
    const follow = (edit) => {
        clearStream();
        setLatest(edit);
        setTouched(list => [edit, ...list.filter(prev => prev.file !== edit.file)]);
        if (!allowed()) {
            pause();
            return false;
        }
        hold.current = false;
        setPaused(false);
        serial.current++;
        setFiles([...edit.files].sort((a, b) => Number(b.endsWith('.css')) - Number(a.endsWith('.css'))));
        const { text, file } = edit;
        setBuffer({ file, text, before: text, preview: text });
        setHighlight(edit);
        setBusy(false);
        setError('');
        setSaved(false);
        setAuto(false);
        return true;
    };
    const open = useCallback(async (file, edit) => {
        if (writing.current)
            return;
        const id = ++serial.current;
        setBusy(true);
        setError('');
        setSaved(false);
        setAuto(false);
        try {
            if (!file) {
                const result = await request(base, { action: 'list' });
                if (id !== serial.current)
                    return;
                const sorted = result.files.sort((a, b) => Number(b.endsWith('.css')) - Number(a.endsWith('.css')));
                setFiles(sorted);
                file = sorted[0];
                if (selected) {
                    // Prefer a stylesheet actually used by the selection.
                    for (const path of sorted.filter(path => path.endsWith('.css'))) {
                        const link = linkFor(selected.ownerDocument, path);
                        if (!link?.sheet)
                            continue;
                        try {
                            if ([...link.sheet.cssRules].some(rule => 'selectorText' in rule &&
                                rule.selectorText !== '*' && selected.matches(String(rule.selectorText)))) {
                                file = path;
                                break;
                            }
                        }
                        catch { /* Inaccessible stylesheet; use the default. */ }
                    }
                }
            }
            if (!file) {
                setHighlight(undefined);
                setBuffer({ file: 'Local.css', before: '', text: '', preview: '' });
            }
            else {
                const { text } = await request(base, { action: 'read', file });
                if (id !== serial.current)
                    return;
                // Never reinstall a stale revision after a manual save or external edit.
                setHighlight(edit && edit.text === text ? { ...edit } : undefined);
                setBuffer({ file, text, before: text, preview: text });
            }
            typing.current = false;
            setGeneration(v => v + 1);
        }
        catch (e) {
            if (id === serial.current)
                setError(e.message);
        }
        finally {
            if (id === serial.current)
                setBusy(false);
        }
    }, [base, selected]);
    const resume = () => {
        if (typing.current || dirty || writing.current)
            return;
        hold.current = false;
        setPaused(false);
        if (stream.current)
            display(stream.current);
        else if (latest)
            void open(latest.file, latest);
    };
    // Resolve actual source matches, not the first stylesheet or a generic
    // occurrence of the tag. A manual draft always owns the current buffer.
    useEffect(() => {
        setResult(undefined);
        if (!(enabled || styles) || !selected || (running && !paused))
            return;
        const controller = new AbortController();
        const { signal } = controller;
        void (async () => {
            const list = { action: 'list', page: request === projectRequest && page.forms.length ? page.location?.pathname : undefined };
            const { files, actions } = await request(base, list, signal);
            const modules = new Map();
            const routes = new Map();
            const result = await Promise.all(files.slice(0, 32).map(async (file) => {
                try {
                    const { text, plans } = await request(base, { action: 'read', file }, signal);
                    if (request === projectRequest && plans?.length)
                        routes.set(file, plans);
                    if (/\.[jt]sx?$/.test(file))
                        modules.set(file, text);
                    const jsx = jsxLocations(selected, file, text);
                    const hit = jsx[0] ?? sourceLocation(selected, file, text).find(h => h.rank > 0);
                    if (hit) {
                        const html = (file.endsWith('.html') || jsx.length) && hit.end ?
                            { file, before: text, from: hit.pos, to: hit.end } : undefined;
                        return { file, rank: hit.rank, html, ambiguous: jsx.length > 1 && jsx[1].rank === hit.rank };
                    }
                }
                catch { /* An unsupported file does not hide other matches. */ }
            }));
            if (signal.aborted)
                return;
            const found = result.flatMap(item => item ? [item] : []).sort((a, b) => b.rank - a.rank);
            const react = reactLocation(selected);
            const sources = found.filter(item => item.html && (react ? /\.[jt]sx$/.test(item.file) : item.file.endsWith('.html')));
            const unique = !sources[0]?.ambiguous && (sources.length === 1 || react && sources[0]?.rank > sources[1]?.rank);
            const html = unique ? sources[0]?.html : undefined;
            if (html && react) {
                html.key = instanceKey(selected);
                if (request === projectRequest)
                    html.binding = recordEdit(selected);
                html.trace = traceValues(modules, html, html.key, html.binding && 'record' in html.binding ? html.binding.record : undefined, html.binding ? undefined : routes);
                const plan = html.trace?.api;
                if (plan && html.key !== undefined && !html.binding) {
                    html.binding = automaticEdit(selected, html.key, plan, async () => {
                        const fresh = await Promise.all([...modules].map(async ([file, original]) => {
                            const { text, plans } = await request(base, { action: 'read', file });
                            return text === original && JSON.stringify(plans) === JSON.stringify(routes.get(file));
                        }));
                        return fresh.every(Boolean);
                    });
                }
            }
            const server = !html && request === projectRequest && actions?.length ?
                actionSource(selected, actions, async () => JSON.stringify((await request(base, list)).actions) === JSON.stringify(actions)) : undefined;
            setResult({ element: selected, files: found.map(m => m.file), html: server ?? html });
        })().catch(() => { if (!signal.aborted)
            setResult({ element: selected, files: [] }); });
        return () => controller.abort();
    }, [enabled || styles, selected, base, running, paused, traceRevision]);
    const restore = useRef(recovery);
    useEffect(() => {
        if (!styles || !selected || running || dirty || busy || finding || error)
            return;
        const file = matches.find(f => f.endsWith('.css')) ?? files.find(f => f.endsWith('.css'));
        if (!buffer || file && file !== buffer.file)
            void open(file);
        else if (!file && !css) {
            setBuffer({ file: 'Local.css', before: '', text: '', preview: '' });
            setGeneration(v => v + 1);
        }
    }, [styles, selected, running, dirty, busy, finding, error, buffer, matches, files, open]);
    useLayoutEffect(() => {
        if (!buffer || (!dirty && !enabled))
            return;
        const persist = () => {
            const entry = { time: Date.now(), visible: enabled, files, file: buffer.file,
                draft: dirty ? buffer : undefined, edit: dirty ? undefined : highlight };
            try {
                sessionStorage.setItem(recoveryKey(base), JSON.stringify(entry));
            }
            catch { /* Optional recovery. */ }
        };
        window.addEventListener('pagehide', persist);
        return () => window.removeEventListener('pagehide', persist);
    }, [enabled, base, files, dirty, buffer, highlight]);
    useEffect(() => {
        if (!enabled || dirty || busy || (running && (latest || stream.current)) || highlight || buffer && css && selected)
            return;
        const previous = restore.current;
        restore.current = undefined;
        void open(files.length ? buffer?.file ?? previous?.file : undefined, previous?.edit);
    }, [enabled, base]);
    useEffect(() => {
        if (!dirty)
            return;
        const warn = (event) => event.preventDefault();
        window.addEventListener('beforeunload', warn);
        return () => window.removeEventListener('beforeunload', warn);
    }, [dirty]);
    const change = (text) => {
        if (!dirty && buffer && text !== buffer.before)
            beforeEdit?.();
        serial.current++;
        if (!writing.current)
            setBusy(false);
        typing.current = buffer?.before !== text;
        if (running || latest)
            pause();
        setHighlight(undefined);
        setError('');
        setSaved(false);
        setBuffer(prev => {
            if (!prev)
                return;
            const issue = prev.file.endsWith('.css') ? checkCSS(text) : '';
            return { ...prev, text, issue, preview: issue ? prev.preview : text };
        });
    };
    const save = async () => {
        if (!buffer || !dirty || busy || writing.current || buffer.issue || !files.includes(buffer.file))
            return;
        writing.current = true;
        setBusy(true);
        setError('');
        try {
            const updated = css && request === projectRequest && nextStylesheet(page, buffer.file);
            const { text } = await request(base, { action: 'save', file: buffer.file, text: buffer.text, before: buffer.before });
            if (updated)
                await updated();
            if (projection.current && buffer.file === htmlMatch?.file)
                projection.current = undefined;
            if (htmlMatch && buffer.file === htmlMatch.file && /\.[jt]sx$/.test(buffer.file)) {
                const { before, from, to } = htmlMatch;
                const match = text.startsWith(before.slice(0, from)) && text.endsWith(before.slice(to)) ?
                    { ...htmlMatch, before: text, to: to + text.length - before.length } : undefined;
                setResult(prev => prev?.element === selected ? { ...prev, html: match } : prev);
            }
            setBuffer(prev => prev && { ...prev, before: text });
            setSaved(true);
            return text;
        }
        catch (e) {
            setError(e.message);
        }
        finally {
            writing.current = false;
            setBusy(false);
        }
    };
    useEffect(() => {
        if (!auto || css || !enabled || busy || !dirty || error || buffer?.issue)
            return;
        const timer = setTimeout(() => void save(), 400);
        return () => clearTimeout(timer);
    }, [auto, css, enabled, busy, dirty, error, buffer]);
    const preview = useRef();
    const live = dirty && css && !compare;
    useLayoutEffect(() => {
        if (!live || !buffer)
            return;
        const original = linkFor(page, buffer.file);
        const node = page.createElement('style');
        node.dataset.designIde = 'source';
        node.dataset.sourceFile = buffer.file;
        if (original && original.sheet) {
            const sheet = original.sheet;
            const disabled = sheet.disabled;
            node.media = original.media;
            original.after(node);
            sheet.disabled = true;
            preview.current = node;
            return () => { node.remove(); sheet.disabled = disabled; preview.current = undefined; };
        }
        page.head.append(node);
        preview.current = node;
        return () => { node.remove(); preview.current = undefined; };
    }, [page, live, buffer?.file]);
    useLayoutEffect(() => {
        if (preview.current)
            preview.current.textContent = compareRule ?? buffer?.preview ?? '';
        const frame = requestAnimationFrame(() => setRevision(r => r + 1));
        return () => cancelAnimationFrame(frame);
    }, [page, live, buffer?.preview, compareRule]);
    useLayoutEffect(() => { typing.current = dirty; }, [dirty]);
    // Swap an entire sandbox draft, not just its text. A new generation also
    // isolates CodeMirror history and invalidates outstanding reads.
    const loadCSS = (next) => {
        serial.current++;
        setFiles([next.file]);
        setBuffer(next);
        setGeneration(v => v + 1);
        setResult(undefined);
        setSaved(false);
        setError('');
        setBusy(false);
        setAuto(false);
    };
    const saveHTML = async ({ file, before, from, to }, fragment) => {
        const text = before.slice(0, from) + fragment + before.slice(to);
        await request(base, { action: 'save', file, before, text });
        if (/\.[jt]sx?$/.test(file))
            retrace(n => n + 1);
        setBuffer(prev => prev?.file === file && prev.text === before ? { file, before: text, text, preview: text } : prev);
        if (buffer?.file === file)
            setGeneration(v => v + 1);
        setResult(prev => prev?.element === selected && prev?.html?.file === file ?
            { ...prev, html: { file, before: text, from, to: from + fragment.length } } : prev);
    };
    return { files, buffer, selection, open, busy, error, dirty, change, save, format, revision, generation, saved, css, live, auto, setAuto, loadCSS,
        htmlMatch, saveHTML, jsxLive, refreshTrace: () => retrace(n => n + 1),
        follow, begin, resume, pause, paused, highlight, latest, running, touched, write, append, clearStream, pending, matches, finding,
        incoming: !paused && !dirty && pending?.file === buffer?.file ? pending : undefined };
}
//# sourceMappingURL=sourceEditor.js.map