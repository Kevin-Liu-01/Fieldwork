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
    return _jsxs("dialog", { className: "rp-player rp-recorded", "aria-label": "Version replay", ref: dialog, "data-design-ide": "replay", onKeyDown: e => e.stopPropagation(), onWheel: e => e.stopPropagation(), onCancel: close, children: [_jsxs("header", { children: [_jsxs("div", { children: [_jsx("strong", { children: version.name }), _jsxs("small", { children: [recording?.incomplete ? 'Partial recording' : 'Recorded', " \u00B7 ", edit ? 'Altura with Codex' : 'Local session'] })] }), edit && _jsxs("button", { className: "dide-btn", onClick: edit, children: [_jsx(Pencil, { size: 14 }), "Edit on canvas"] }), _jsx("button", { "aria-label": "Close replay", onClick: close, children: _jsx(X, { size: 16 }) })] }), recording && !error ? _jsx(Playback, { data: recording, base: base, onError: setError }) : _jsx("p", { role: "status", children: error ? 'Recording unavailable.' : 'Opening recording…' })] });
}
function Surface({ state, base, blend, frames }) {
    const canvas = useRef(null);
    const current = useRef(null);
    const last = useRef(state.frameAt);
    const [size, setSize] = useState([1, 1]);
    useLayoutEffect(() => {
        const advance = state.frameAt > last.current;
        last.current = state.frameAt;
        // Animate on the compositor, independently of CodeMirror and React.
        // The opaque previous capture stays underneath until the next frame.
        if (!blend || !advance)
            return;
        const fade = current.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: 'ease-out' });
        return () => fade?.cancel();
    }, [blend, state.frameAt]);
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
    return _jsxs("div", { className: "rp-stage", children: [frames.map(src => _jsx("img", { alt: src === state.image ? 'Recorded page' : '', ref: src === state.image ? current : null, style: src === state.image ? { opacity: 1, zIndex: 1 } : { opacity: blend && src === state.previous ? 1 : 0 }, src: src.startsWith('data:') ? src : base + src, onLoad: e => {
                    const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
                    setSize(prev => prev[0] === w && prev[1] === h ? prev : [w, h]);
                } }, base ? 'local' : src)), _jsx("canvas", { ref: canvas, width: size[0], height: size[1], "aria-label": "Recorded drawing" })] });
}
function Playback({ data, base, onError }) {
    const play = useMemo(() => playRecording(data), [data]);
    const workspace = useRef(null);
    const [ready, setReady] = useState(!!base);
    const frames = useMemo(() => base ? [] : [...new Set(data.events.flatMap(e => e.type === 'frame' ? [e.image] : []))], [base, data]);
    // Decode the actual mounted demo images. Replacing an <img> at the
    // timestamp can still cause a blank paint even with a warm HTTP cache.
    useLayoutEffect(() => {
        if (base)
            return;
        let cancelled = false;
        const images = workspace.current.querySelectorAll('.rp-stage img');
        Promise.all([...images].map(img => img.decode())).then(() => {
            if (!cancelled)
                setReady(true);
        }).catch(() => { if (!cancelled)
            onError(true); });
        return () => { cancelled = true; };
    }, [base, frames, onError]);
    const [time, setTime] = useState(0);
    const [speed, setSpeed] = useState(1);
    const [running, setRunning] = useState(true);
    const [raw, setRaw] = useState(false);
    const chat = useRef(null);
    const end = time >= data.duration;
    const state = useMemo(() => play(time), [play, time]);
    const reduced = useMemo(() => matchMedia('(prefers-reduced-motion: reduce)').matches, []);
    // Only blend predecoded, same-viewport demo captures. Seek and pause are exact.
    const blend = running && !end && !base && !!state.previous && !reduced;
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
    return _jsxs(_Fragment, { children: [!ready && _jsx("p", { role: "status", children: "Loading canvas\u2026" }), _jsxs("div", { className: "rp-workspace", ref: workspace, style: ready ? undefined : { visibility: 'hidden', position: 'absolute' }, children: [_jsx(Surface, { base: base, state: state, blend: blend, frames: base ? (state.image ? [state.image] : []) : frames }), _jsxs("aside", { children: [_jsxs("div", { className: "rp-chat", ref: chat, children: [!state.chat.length && _jsx("p", { children: end ? 'No prompts in this version.' : 'Recorded canvas' }), state.chat.map((turn, i) => _jsxs(React.Fragment, { children: [_jsxs("div", { className: "rp-request", children: [_jsxs("strong", { children: [_jsx(User, { size: 14 }), "You"] }), turn.prompt] }), _jsxs("div", { className: "rp-response", children: [_jsx(AgentMark, { provider: turn.provider, size: 17 }), _jsxs("div", { children: [_jsx("strong", { children: agentName[turn.provider] || 'Agent' }), _jsx("p", { children: turn.reply || (i === state.chat.length - 1 && !end ? state.status + '…' : '') })] })] })] }, i))] }), _jsxs("div", { className: "rp-file", "data-editing": state.status === 'Writing', children: [_jsx(Code, { size: 15 }), _jsx("span", { children: stream ? 'Model output' : state.file || 'Code' }), state.raw && state.file && _jsx("button", { onClick: () => setRaw(!raw), children: raw ? 'Editor' : 'Raw stream' }), _jsx("small", { children: state.status })] }), stream || state.file ? _jsx(StreamEditor, { file: stream ? 'stream.txt' : state.file, text: stream ? state.raw : state.text, cursor: stream ? state.raw.length : state.cursor, pause: pause }) :
                                _jsx("p", { className: "rp-empty", children: end ? 'No streamed code in this version.' : 'No code changes yet.' })] })] }), ready && _jsxs("footer", { children: [_jsx("button", { className: "dide-btn", disabled: !data.duration, "aria-label": end ? 'Play again' : running ? 'Pause replay' : 'Resume replay', onClick: () => { if (end)
                            setTime(0); setRunning(!running || end); }, children: end ? _jsx(RotateCcw, { size: 16 }) : running ? 'Ⅱ' : _jsx(Play, { size: 16 }) }), _jsxs("time", { children: [clock(time), " / ", clock(data.duration)] }), _jsx("input", { type: "range", "aria-label": "Replay position", min: 0, max: data.duration, value: time, step: "any", "aria-valuetext": clock(time) + ' · ' + state.status, onChange: e => { setRunning(false); setTime(e.currentTarget.valueAsNumber); } }), _jsxs("button", { "aria-label": "Playback speed", onClick: () => setSpeed(speed === 2 ? .5 : speed === .5 ? 1 : 2), children: [speed, "\u00D7"] })] })] });
}
const StreamEditor = React.memo(ReplayEditor);
//# sourceMappingURL=RecordedReplay.js.map