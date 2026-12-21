import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { compactRecording } from '../replayClock.js';
import { renderPage, visualUpdate } from './replayPage.js';
import { replayBase, runnable, sandboxDocument, scriptUpdate } from './replaySandbox.js';
import { paint } from './marks.js';
import { playRecording } from './replayState.js';
import { ReplayEditor } from './CodePanel.js';
import { AgentMark, agentName } from './AgentMark.js';
import { Code, Pencil, Play, RotateCcw, User, X } from './StudioIcons.js';
const clock = (ms) => Math.floor(ms / 60000) + ':' + String(Math.floor(ms / 1000) % 60).padStart(2, '0');
export function RecordedReplay({ version, base, close, edit }) {
    const dialog = useRef(null);
    const [recording, setRecording] = useState();
    const [error, setError] = useState(false);
    useLayoutEffect(() => {
        const element = dialog.current;
        element.showModal();
        const controller = new AbortController();
        const url = edit ? '/history/' + version.id + '/recording.json' : base + '/api/recordings/' + version.id;
        fetch(url, { signal: controller.signal }).then(r => r.json()).then((data) => {
            if (data.format !== 1 || !Array.isArray(data.events))
                throw Error();
            if (!controller.signal.aborted)
                setRecording(edit ? data : compactRecording(data));
        }).catch(() => { if (!controller.signal.aborted)
            setError(true); });
        return () => { controller.abort(); element.close(); };
    }, [version.id, base, !!edit]);
    return _jsxs("dialog", { className: "rp-player rp-recorded", "aria-label": "Version replay", ref: dialog, "data-design-ide": "replay", onKeyDown: e => e.stopPropagation(), onWheel: e => e.stopPropagation(), onCancel: close, children: [_jsxs("header", { children: [_jsxs("div", { children: [_jsx("strong", { children: version.name }), _jsxs("small", { children: [recording?.incomplete ? 'Partial recording' : 'Recorded', " \u00B7 ", edit ? 'Altura with Codex' :
                                        !recording ? 'Local session' : !recording.duration ? 'Still' : runnable(recording.program ?? '') ?
                                            (recording.runtime ? 'React replay · Idle time skipped' : 'Live code · Idle time skipped') :
                                            recording.events.some(e => e.type === 'page') ? 'HTML & CSS · Idle time skipped' : 'Snapshot replay'] })] }), edit && _jsxs("button", { className: "dide-btn", onClick: edit, children: [_jsx(Pencil, { size: 14 }), "Edit on canvas"] }), _jsx("button", { "aria-label": "Close replay", onClick: close, children: _jsx(X, { size: 16 }) })] }), recording && !error ? _jsx(Playback, { data: recording, base: base, live: edit ? version.id : undefined, onError: setError }) : _jsx("p", { role: "status", children: error ? 'Recording unavailable.' : 'Opening recording…' })] });
}
function Surface({ state, runtime, base, live, running, ready, fail }) {
    const canvas = useRef(null);
    const frame = useRef(null);
    const [size, setSize] = useState(live ? [390, 844] : [1, 1]);
    const [loaded, setLoaded] = useState(false);
    const local = state.page;
    const [sandbox] = useState(() => local && runnable(state.program) ? sandboxDocument(local) : null);
    const port = useRef();
    useLayoutEffect(() => () => port.current?.close(), []);
    const width = local?.width ?? 390, height = local?.height ?? 844;
    const last = useRef();
    const previous = useRef(0);
    useLayoutEffect(() => {
        const el = frame.current;
        if (!el)
            return;
        const observer = new ResizeObserver(([{ contentRect }]) => {
            el.style.transform = 'scale(' + Math.min(contentRect.width / width, contentRect.height / height) + ')';
        });
        observer.observe(el.parentElement);
        const timer = live ? setTimeout(() => { if (!el.contentWindow?.alturaReplay)
            fail(true); }, 15000) : undefined;
        return () => { observer.disconnect(); clearTimeout(timer); };
    }, [fail, live, width, height, !!local]);
    useLayoutEffect(() => {
        if (!loaded)
            return;
        frame.current.inert = running;
        if (local) {
            const update = visualUpdate(state, local);
            const key = JSON.stringify([update.markup, update.inline, update.css, state.scriptPreview || state.program]);
            const reset = previous.current > state.index || local !== last.current?.page;
            if (reset || last.current?.key !== key) {
                if (port.current)
                    port.current.postMessage(scriptUpdate(state, local, reset));
                else
                    renderPage(frame.current.contentDocument, update, reset);
            }
            last.current = { page: local, key };
            previous.current = state.index;
            return;
        }
        const win = frame.current.contentWindow;
        if (!win?.alturaReplay)
            return;
        const reset = state.index < previous.current || !running && state.index !== previous.current;
        if (!running)
            win.document.getAnimations().forEach(a => a.cancel());
        win.alturaReplay(state.index, running && !reset, reset);
        previous.current = state.index;
    }, [loaded, state.index, running, local]);
    useLayoutEffect(() => { if (local)
        setSize([local.width, local.height]); }, [local]);
    useLayoutEffect(() => {
        const ctx = canvas.current?.getContext('2d');
        if (!ctx)
            return;
        ctx.clearRect(0, 0, size[0], size[1]);
        for (const stroke of state.strokes) {
            ctx.save();
            if (stroke.anchor)
                ctx.translate(stroke.anchor.x, stroke.anchor.y);
            paint(ctx, stroke);
            ctx.restore();
        }
        if (state.active)
            paint(ctx, state.active);
    }, [state.index, size]);
    return _jsxs("div", { className: "rp-stage", children: [sandbox ? _jsx("iframe", { ref: frame, title: "Live website replay", "data-design-ide": "playback", sandbox: "allow-scripts", style: { width, height }, referrerPolicy: "no-referrer", srcDoc: sandbox, onLoad: e => {
                    if (port.current)
                        return;
                    const channel = new MessageChannel();
                    port.current = channel.port1;
                    e.currentTarget.contentWindow.postMessage('init', '*', [channel.port2]);
                    if (runtime)
                        channel.port1.postMessage({ runtime });
                    setLoaded(true);
                    ready(true);
                } }) :
                local ? _jsx("iframe", { ref: frame, title: "Live website replay", "data-design-ide": "playback", sandbox: "allow-same-origin", style: { width, height }, referrerPolicy: "no-referrer", srcDoc: `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; form-action 'none'; base-uri 'self'"><base href="${replayBase(local)}"><style>html{scrollbar-width:none;overflow-anchor:none;scroll-behavior:auto!important}</style><body>`, onLoad: e => {
                        const doc = e.currentTarget.contentDocument;
                        doc.addEventListener('click', ev => { if (ev.target?.closest?.('a'))
                            ev.preventDefault(); }, true);
                        setLoaded(true);
                        ready(true);
                    } }) :
                    live ? _jsx("iframe", { ref: frame, title: "Live Altura replay", width: "390", height: "844", src: '/replay.html?version=' + live + '#lavaredo', onLoad: e => {
                            const win = e.currentTarget.contentWindow;
                            if (!win || win.location.href === 'about:blank')
                                return;
                            const start = () => { setLoaded(true); ready(true); };
                            if (win.alturaReplay)
                                start();
                            else
                                win.document.addEventListener('altura-ready', start, { once: true });
                        } }) :
                        state.image && _jsx("img", { alt: "Recorded page", src: state.image.startsWith('data:') ? state.image : base + state.image, onLoad: e => setSize([e.currentTarget.naturalWidth, e.currentTarget.naturalHeight]) }), _jsx("canvas", { ref: canvas, width: size[0], height: size[1], "aria-label": "Recorded drawing" })] });
}
function Playback({ data, base, live, onError }) {
    const play = useMemo(() => playRecording(data), [data]);
    const [ready, setReady] = useState(!live && !data.events.some(e => e.type === 'page'));
    const [time, setTime] = useState(0);
    const [speed, setSpeed] = useState(1);
    const [running, setRunning] = useState(true);
    const [raw, setRaw] = useState(false);
    const chat = useRef(null);
    const end = time >= data.duration;
    const state = useMemo(() => play(time), [play, time]);
    const pause = React.useCallback(() => setRunning(false), []);
    useLayoutEffect(() => {
        const el = chat.current;
        el.scrollTop = el.scrollHeight;
    }, [state.chat.length, state.chat.at(-1)?.reply]);
    useEffect(() => {
        if (!ready || !running || end)
            return;
        let last = performance.now(), raf = 0;
        const tick = (now) => {
            const dt = now - last;
            last = now;
            if (!document.hidden && dt > 0)
                setTime(t => Math.min(data.duration, t + dt * speed));
            raf = requestAnimationFrame(tick);
        };
        const reset = () => { last = performance.now(); };
        document.addEventListener('visibilitychange', reset);
        raf = requestAnimationFrame(tick);
        return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', reset); };
    }, [ready, running, speed, end, data]);
    const stream = !!state.raw && (raw || !state.file);
    return _jsxs(_Fragment, { children: [!ready && _jsx("p", { role: "status", children: "Loading canvas\u2026" }), _jsxs("div", { className: "rp-workspace", style: ready ? undefined : { visibility: 'hidden', position: 'absolute' }, children: [_jsx(Surface, { base: base, live: live, runtime: data.runtime, state: state, running: running && !end, ready: setReady, fail: onError }), _jsxs("aside", { children: [_jsxs("div", { className: "rp-chat", ref: chat, children: [!state.chat.length && _jsx("p", { children: end ? 'No prompts in this version.' : live ? 'Pause to try the live website.' : 'Recorded canvas' }), state.chat.map((turn, i) => _jsxs(React.Fragment, { children: [_jsxs("div", { className: "rp-request", children: [_jsxs("strong", { children: [_jsx(User, { size: 14 }), "You"] }), turn.prompt] }), _jsxs("div", { className: "rp-response", children: [_jsx(AgentMark, { provider: turn.provider, size: 17 }), _jsxs("div", { children: [_jsx("strong", { children: agentName[turn.provider] || 'Agent' }), _jsx("p", { children: turn.reply || (i === state.chat.length - 1 && !end ? state.status + '…' : '') })] })] })] }, i))] }), _jsxs("div", { className: "rp-file", "data-editing": state.status === 'Writing', children: [_jsx(Code, { size: 15 }), _jsx("span", { children: stream ? 'Model output' : state.file || 'Code' }), state.raw && state.file && _jsx("button", { onClick: () => setRaw(!raw), children: raw ? 'Editor' : 'Raw stream' }), _jsx("small", { children: state.status })] }), stream || state.file ? _jsx(StreamEditor, { file: stream ? 'stream.txt' : state.file, text: stream ? state.raw : state.text, cursor: stream ? state.raw.length : state.cursor, pause: pause }) :
                                _jsx("p", { className: "rp-empty", children: end ? 'No streamed code in this version.' : 'No code changes yet.' })] })] }), ready && _jsxs("footer", { children: [_jsx("button", { className: "dide-btn", disabled: !data.duration, "aria-label": end ? 'Play again' : running ? 'Pause replay' : 'Resume replay', onClick: () => { if (end)
                            setTime(0); setRunning(!running || end); }, children: end ? _jsx(RotateCcw, { size: 16 }) : running ? 'Ⅱ' : _jsx(Play, { size: 16 }) }), _jsxs("time", { children: [clock(time), " / ", clock(data.duration)] }), _jsx("input", { type: "range", "aria-label": "Replay position", disabled: !data.duration, min: 0, max: data.duration || 1, value: time, step: "any", "aria-valuetext": clock(time) + ' · ' + state.status, onChange: e => { setRunning(false); setTime(e.currentTarget.valueAsNumber); } }), _jsxs("button", { "aria-label": "Playback speed", onClick: () => setSpeed(speed === 2 ? .5 : speed === .5 ? 1 : 2), children: [speed, "\u00D7"] })] })] });
}
const StreamEditor = React.memo(ReplayEditor);
//# sourceMappingURL=RecordedReplay.js.map