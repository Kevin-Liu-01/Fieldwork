import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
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
                setRecording(data);
        }).catch(() => { if (!controller.signal.aborted)
            setError(true); });
        return () => { controller.abort(); element.close(); };
    }, [version.id, base, !!edit]);
    return _jsxs("dialog", { className: "rp-player rp-recorded", "aria-label": "Version replay", ref: dialog, "data-design-ide": "replay", onKeyDown: e => e.stopPropagation(), onWheel: e => e.stopPropagation(), onCancel: close, children: [_jsxs("header", { children: [_jsxs("div", { children: [_jsx("strong", { children: version.name }), _jsxs("small", { children: [recording?.incomplete ? 'Partial recording' : 'Recorded', " \u00B7 ", edit ? 'Altura with Codex' : 'Local session'] })] }), edit && _jsxs("button", { className: "dide-btn", onClick: edit, children: [_jsx(Pencil, { size: 14 }), "Edit on canvas"] }), _jsx("button", { "aria-label": "Close replay", onClick: close, children: _jsx(X, { size: 16 }) })] }), recording && !error ? _jsx(Playback, { data: recording, base: base, live: edit ? version.id : undefined, onError: setError }) : _jsx("p", { role: "status", children: error ? 'Recording unavailable.' : 'Opening recording…' })] });
}
function Surface({ state, base, live, running, ready, fail }) {
    const canvas = useRef(null);
    const frame = useRef(null);
    const [size, setSize] = useState(live ? [390, 844] : [1, 1]);
    const [loaded, setLoaded] = useState(false);
    const previous = useRef(0);
    useLayoutEffect(() => {
        const el = frame.current;
        if (!el)
            return;
        const observer = new ResizeObserver(([{ contentRect }]) => {
            el.style.transform = 'scale(' + Math.min(contentRect.width / 390, contentRect.height / 844) + ')';
        });
        observer.observe(el.parentElement);
        const timer = setTimeout(() => { if (!el.contentWindow?.alturaReplay)
            fail(true); }, 15000);
        return () => { observer.disconnect(); clearTimeout(timer); };
    }, [fail]);
    useLayoutEffect(() => {
        if (!loaded)
            return;
        frame.current.inert = running;
        const win = frame.current.contentWindow;
        if (!win?.alturaReplay)
            return;
        const reset = state.index < previous.current || !running && state.index !== previous.current;
        if (!running)
            win.document.getAnimations().forEach(a => a.cancel());
        win.alturaReplay(state.index, running && !reset, reset);
        previous.current = state.index;
    }, [loaded, state.index, running]);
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
    return _jsxs("div", { className: "rp-stage", children: [live ? _jsx("iframe", { ref: frame, title: "Live Altura replay", width: "390", height: "844", src: '/replay.html?version=' + live + '#lavaredo', onLoad: e => {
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
    const [ready, setReady] = useState(!live);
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
    return _jsxs(_Fragment, { children: [!ready && _jsx("p", { role: "status", children: "Loading canvas\u2026" }), _jsxs("div", { className: "rp-workspace", style: ready ? undefined : { visibility: 'hidden', position: 'absolute' }, children: [_jsx(Surface, { base: base, live: live, state: state, running: running && !end, ready: setReady, fail: onError }), _jsxs("aside", { children: [_jsxs("div", { className: "rp-chat", ref: chat, children: [!state.chat.length && _jsx("p", { children: end ? 'No prompts in this version.' : live ? 'Pause to try the live website.' : 'Recorded canvas' }), state.chat.map((turn, i) => _jsxs(React.Fragment, { children: [_jsxs("div", { className: "rp-request", children: [_jsxs("strong", { children: [_jsx(User, { size: 14 }), "You"] }), turn.prompt] }), _jsxs("div", { className: "rp-response", children: [_jsx(AgentMark, { provider: turn.provider, size: 17 }), _jsxs("div", { children: [_jsx("strong", { children: agentName[turn.provider] || 'Agent' }), _jsx("p", { children: turn.reply || (i === state.chat.length - 1 && !end ? state.status + '…' : '') })] })] })] }, i))] }), _jsxs("div", { className: "rp-file", "data-editing": state.status === 'Writing', children: [_jsx(Code, { size: 15 }), _jsx("span", { children: stream ? 'Model output' : state.file || 'Code' }), state.raw && state.file && _jsx("button", { onClick: () => setRaw(!raw), children: raw ? 'Editor' : 'Raw stream' }), _jsx("small", { children: state.status })] }), stream || state.file ? _jsx(StreamEditor, { file: stream ? 'stream.txt' : state.file, text: stream ? state.raw : state.text, cursor: stream ? state.raw.length : state.cursor, pause: pause }) :
                                _jsx("p", { className: "rp-empty", children: end ? 'No streamed code in this version.' : 'No code changes yet.' })] })] }), ready && _jsxs("footer", { children: [_jsx("button", { className: "dide-btn", disabled: !data.duration, "aria-label": end ? 'Play again' : running ? 'Pause replay' : 'Resume replay', onClick: () => { if (end)
                            setTime(0); setRunning(!running || end); }, children: end ? _jsx(RotateCcw, { size: 16 }) : running ? 'Ⅱ' : _jsx(Play, { size: 16 }) }), _jsxs("time", { children: [clock(time), " / ", clock(data.duration)] }), _jsx("input", { type: "range", "aria-label": "Replay position", min: 0, max: data.duration, value: time, step: "any", "aria-valuetext": clock(time) + ' · ' + state.status, onChange: e => { setRunning(false); setTime(e.currentTarget.valueAsNumber); } }), _jsxs("button", { "aria-label": "Playback speed", onClick: () => setSpeed(speed === 2 ? .5 : speed === .5 ? 1 : 2), children: [speed, "\u00D7"] })] })] });
}
const StreamEditor = React.memo(ReplayEditor);
//# sourceMappingURL=RecordedReplay.js.map