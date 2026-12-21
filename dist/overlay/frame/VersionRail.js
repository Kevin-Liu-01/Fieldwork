import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { GitCompareArrows, MessageSquareText, PanelsTopLeft, Camera, History, ChevronDown, ArrowUpRight, Play } from '../StudioIcons.js';
export function VersionRail({ versions, selectedId, daemonBase, onSelect, onCapture, onHistory, disabled, demo, onReplay, canReplay, onOpenEvidence, onCompare, onRevise }) {
    const [previewId, setPreviewId] = useState();
    const [open, setOpen] = useState(false);
    const rail = useRef(null);
    const trigger = useRef(null);
    const buttons = useRef([]);
    const selected = versions.findIndex(v => v.id === selectedId);
    const index = selected < 0 ? versions.length - 1 : selected;
    const preview = versions.find(v => v.id === previewId) ?? versions[index];
    const close = () => { setOpen(false); setPreviewId(undefined); };
    const select = (version) => {
        if (demo)
            close();
        else
            setPreviewId(version.id);
        onSelect(version);
    };
    useEffect(() => {
        if (!open)
            return;
        const outside = (e) => {
            if (!rail.current?.contains(e.target))
                close();
        };
        const escape = (e) => {
            if (e.key !== 'Escape')
                return;
            e.stopImmediatePropagation();
            e.preventDefault();
            close();
            trigger.current?.focus();
        };
        buttons.current[index]?.scrollIntoView({ inline: 'center', block: 'nearest' });
        document.addEventListener('pointerdown', outside, true);
        document.addEventListener('focusin', outside, true);
        window.addEventListener('keydown', escape, true);
        return () => {
            document.removeEventListener('pointerdown', outside, true);
            document.removeEventListener('focusin', outside, true);
            window.removeEventListener('keydown', escape, true);
        };
    }, [open, index]);
    return _jsxs("nav", { className: "dide-version-rail", ref: rail, "aria-label": "Version navigation", children: [_jsxs("button", { ref: trigger, className: "dide-version-trigger", "aria-expanded": open, "aria-haspopup": "dialog", title: "Versions and snapshots", "aria-label": "Versions", onClick: () => open ? close() : setOpen(true), children: [_jsx(History, { size: 16 }), _jsx("span", { children: index < 0 ? 'Versions' : 'V' + (index + 1) }), _jsx(ChevronDown, { size: 12 })] }), open && _jsxs("section", { role: "dialog", "aria-label": "Project versions", className: "dide-version-preview", children: [_jsxs("div", { className: "dide-version-heading", children: [_jsx("strong", { children: "Versions" }), _jsxs("button", { disabled: disabled, onClick: () => { close(); onCapture(); }, children: [_jsx(Camera, { size: 15 }), "Save version"] })] }), !demo && _jsx("small", { children: "Submitted drawings, prompts, source streams and page snapshots are saved locally with each version." }), preview ? _jsxs(_Fragment, { children: [_jsx("div", { className: "dide-version-preview-media", children: demo ? _jsxs("button", { className: "dide-open-snapshot", disabled: disabled, onClick: () => select(preview), "aria-label": 'Edit ' + preview.name + ' on canvas', children: [_jsx("img", { src: preview.screenshotPath, alt: "" }, preview.id), _jsxs("span", { children: ["Edit on canvas ", _jsx(ArrowUpRight, { size: 14 })] })] }) : _jsxs(_Fragment, { children: [_jsx("img", { src: daemonBase + preview.screenshotPath, alt: 'Screenshot of ' + preview.name }, preview.id), _jsx("span", { children: preview.status ?? 'draft' })] }) }), _jsx("div", { className: "dide-version-ticks", role: "group", "aria-label": "Browse snapshots", children: versions.map((v, i) => _jsxs("button", { className: "dide-version-tick", ref: el => { buttons.current[i] = el; }, "aria-label": 'V' + (i + 1) + ' · ' + v.name, title: v.name, "aria-current": i === index ? 'step' : undefined, "data-active": preview === v, onFocus: () => setPreviewId(v.id), disabled: demo && disabled, onPointerEnter: () => setPreviewId(v.id), onClick: () => select(v), onKeyDown: e => {
                                        const dest = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: versions.length - 1 }[e.key];
                                        if (typeof dest !== 'number')
                                            return;
                                        e.preventDefault();
                                        buttons.current[dest]?.focus();
                                    }, children: ["V", i + 1] }, v.id)) }), _jsxs("div", { className: "dide-version-info", children: [_jsx("strong", { children: preview.name }), _jsxs("time", { children: [new Date(preview.timestamp).toLocaleString(), " \u00B7 ", demo ? 'Editable' : preview.workspaceCaptured ? 'Source saved' : 'Screenshot only', preview.recording && (preview.recording.incomplete ? ' · Partial replay' : preview.recording.events === 1 ? ' · Still' : ' · ' + Math.ceil(preview.recording.duration / 1000) + 's')] }), preview.note && _jsx("p", { children: preview.note })] }), _jsxs("div", { className: "dide-version-preview-actions", children: [onReplay && canReplay?.(preview) && _jsxs("button", { className: "dide-btn", disabled: disabled, onClick: () => { close(); onReplay(preview); }, children: [_jsx(Play, { size: 13 }), "Replay"] }), _jsxs("button", { onClick: () => { close(); onOpenEvidence(preview); }, children: [_jsx(PanelsTopLeft, { size: 13 }), demo ? (canReplay?.(preview) ? 'View process' : 'Details') : 'Evidence'] }), _jsxs("button", { onClick: () => { close(); onCompare(preview); }, children: [_jsx(GitCompareArrows, { size: 13 }), "Compare"] }), onRevise && _jsxs("button", { onClick: () => { close(); onRevise(preview); }, children: [_jsx(MessageSquareText, { size: 13 }), "Revise"] })] })] }) : _jsx("p", { children: "Save the current page to start your version history." }), _jsxs("button", { className: "dide-version-all", onClick: () => { close(); onHistory(); }, children: ["Version history", _jsx(ArrowUpRight, { size: 14 })] })] })] });
}
//# sourceMappingURL=VersionRail.js.map