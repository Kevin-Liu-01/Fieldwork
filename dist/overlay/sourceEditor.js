import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cssLanguage } from '@codemirror/lang-css';
import { htmlLanguage } from '@codemirror/lang-html';
import { javascriptLanguage, tsxLanguage, typescriptLanguage, jsxLanguage } from '@codemirror/lang-javascript';
async function request(base, payload, signal) {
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
export function useSourceEditor(base, page, enabled, compare, selected, running, recovery) {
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
    const format = useCallback(async (file, text) => (await request(base, { action: 'format', file, text })).text, [base]);
    const css = buffer?.file.endsWith('.css');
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
        if (!enabled || !selected || (running && !paused))
            return;
        const controller = new AbortController();
        const { signal } = controller;
        void (async () => {
            const { files } = await request(base, { action: 'list' }, signal);
            const result = await Promise.all(files.slice(0, 32).map(async (file) => {
                try {
                    const { text } = await request(base, { action: 'read', file }, signal);
                    const hit = sourceLocation(selected, file, text).find(h => h.rank > 0);
                    if (hit)
                        return { file, rank: hit.rank };
                }
                catch { /* An unsupported file does not hide other matches. */ }
            }));
            if (signal.aborted)
                return;
            const found = result.flatMap(item => item ? [item] : []).sort((a, b) => b.rank - a.rank);
            setResult({ element: selected, files: found.map(m => m.file) });
        })().catch(() => { if (!signal.aborted)
            setResult({ element: selected, files: [] }); });
        return () => controller.abort();
    }, [enabled, selected, base, running, paused]);
    const restore = useRef(recovery);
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
        if (!enabled || dirty || busy || (running && (latest || stream.current)) || highlight)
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
        if (!buffer || !dirty || busy || writing.current || buffer.issue || !files.length)
            return;
        writing.current = true;
        setBusy(true);
        setError('');
        try {
            const updated = css && nextStylesheet(page, buffer.file);
            const { text } = await request(base, { action: 'save', file: buffer.file, text: buffer.text, before: buffer.before });
            if (updated)
                await updated();
            setBuffer(prev => prev && { ...prev, before: text });
            setSaved(true);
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
            preview.current.textContent = buffer?.preview ?? '';
        const frame = requestAnimationFrame(() => setRevision(r => r + 1));
        return () => cancelAnimationFrame(frame);
    }, [page, live, buffer?.preview]);
    useLayoutEffect(() => { typing.current = dirty; }, [dirty]);
    return { files, buffer, open, busy, error, dirty, change, save, format, revision, generation, saved, css, live, auto, setAuto,
        follow, begin, resume, pause, paused, highlight, latest, running, touched, write, append, clearStream, pending, matches, finding,
        incoming: !paused && !dirty && pending?.file === buffer?.file ? pending : undefined };
}
//# sourceMappingURL=sourceEditor.js.map