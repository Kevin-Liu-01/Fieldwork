import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GitCompareArrows, MessageSquareText, PanelsTopLeft, X } from 'lucide-react';
import { FRAME_FADE, FRAME_REDUCED, FRAME_SPRING } from './frame-motion.js';
function tickScale(index, activeIndex) {
    const distance = Math.abs(index - activeIndex);
    if (distance === 0)
        return 1;
    if (distance === 1)
        return 0.68;
    if (distance === 2)
        return 0.44;
    return 0.25;
}
export function VersionRail({ versions, selectedId, daemonBase, onSelect, onOpenEvidence, onCompare, onRevise }) {
    const [previewId, setPreviewId] = useState(null);
    const [pinnedId, setPinnedId] = useState(null);
    const buttonRefs = useRef([]);
    const reducedMotion = useReducedMotion();
    const orderedVersions = useMemo(() => [...versions].reverse(), [versions]);
    const selectedIndex = Math.max(0, orderedVersions.findIndex((version) => version.id === selectedId));
    const activeId = previewId ?? pinnedId ?? selectedId ?? orderedVersions[0]?.id;
    const activeIndex = Math.max(0, orderedVersions.findIndex((version) => version.id === activeId));
    const activeVersion = orderedVersions.find((version) => version.id === activeId);
    const moveFocus = (index) => {
        const nextIndex = Math.max(0, Math.min(orderedVersions.length - 1, index));
        const version = orderedVersions[nextIndex];
        if (!version)
            return;
        buttonRefs.current[nextIndex]?.focus();
        setPreviewId(version.id);
    };
    if (versions.length === 0) {
        return (_jsxs("div", { className: "dide-version-rail dide-version-rail-empty", "aria-label": "Version navigation", children: [_jsx("span", { className: "dide-version-rail-caption", children: "Versions" }), _jsx("div", { "aria-hidden": "true", children: Array.from({ length: 7 }, (_, index) => _jsx("i", { style: { '--dide-tick-scale': 0.25 + (index === 3 ? 0.35 : 0) } }, index)) })] }));
    }
    return (_jsxs("nav", { className: "dide-version-rail", "aria-label": "Version navigation", onPointerLeave: () => setPreviewId(null), onKeyDown: (event) => {
            if (event.key === 'Escape') {
                setPinnedId(null);
                setPreviewId(null);
                buttonRefs.current[selectedIndex]?.focus();
            }
        }, children: [_jsx("span", { className: "dide-version-rail-caption", children: "Versions" }), _jsx("div", { className: "dide-version-ticks", children: orderedVersions.map((version, index) => {
                    const isSelected = version.id === selectedId;
                    const isActive = version.id === activeId;
                    return (_jsx("button", { ref: (element) => { buttonRefs.current[index] = element; }, className: "dide-version-tick", "data-selected": isSelected, "data-active": isActive, "aria-label": `${version.name}, ${new Date(version.timestamp).toLocaleString()}`, "aria-current": isSelected ? 'step' : undefined, tabIndex: isSelected || (!selectedId && index === 0) ? 0 : -1, style: { '--dide-tick-scale': tickScale(index, activeIndex) }, onPointerEnter: () => setPreviewId(version.id), onFocus: () => setPreviewId(version.id), onBlur: (event) => {
                            if (!event.currentTarget.parentElement?.parentElement?.contains(event.relatedTarget))
                                setPreviewId(null);
                        }, onClick: () => {
                            setPinnedId(version.id);
                            setPreviewId(version.id);
                            onSelect(version);
                        }, onKeyDown: (event) => {
                            if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
                                event.preventDefault();
                                moveFocus(index + 1);
                            }
                            else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
                                event.preventDefault();
                                moveFocus(index - 1);
                            }
                            else if (event.key === 'Home') {
                                event.preventDefault();
                                moveFocus(0);
                            }
                            else if (event.key === 'End') {
                                event.preventDefault();
                                moveFocus(orderedVersions.length - 1);
                            }
                        }, children: _jsx(motion.span, { layout: true, transition: reducedMotion ? FRAME_REDUCED : FRAME_SPRING, "aria-hidden": "true" }) }, version.id));
                }) }), _jsx(AnimatePresence, { children: activeVersion && (previewId || pinnedId) && (_jsxs(motion.section, { className: "dide-version-preview", initial: reducedMotion ? false : { opacity: 0, x: -8, scale: 0.985 }, animate: { opacity: 1, x: 0, scale: 1 }, exit: reducedMotion ? { opacity: 0 } : { opacity: 0, x: -6, scale: 0.99 }, transition: reducedMotion ? FRAME_REDUCED : FRAME_FADE, "aria-label": `Preview ${activeVersion.name}`, children: [_jsxs("div", { className: "dide-version-preview-media", children: [_jsx("img", { src: `${daemonBase}${activeVersion.screenshotPath}`, alt: `Screenshot of ${activeVersion.name}` }), _jsx("span", { "data-status": activeVersion.status, children: activeVersion.status ?? 'draft' })] }), _jsxs("header", { children: [_jsxs("div", { children: [_jsx("strong", { children: activeVersion.name }), _jsx("time", { children: new Date(activeVersion.timestamp).toLocaleString() })] }), pinnedId && (_jsx("button", { onClick: () => { setPinnedId(null); setPreviewId(null); }, "aria-label": "Close pinned version preview", children: _jsx(X, { size: 12 }) }))] }), activeVersion.note && _jsx("p", { children: activeVersion.note }), _jsxs("div", { className: "dide-version-preview-facts", children: [_jsx("span", { children: activeVersion.audit ? `${activeVersion.audit.health}/100 health` : 'not audited' }), _jsxs("span", { children: [activeVersion.evidence?.messageCount ?? 0, " messages"] }), _jsx("span", { children: activeVersion.workspaceCaptured ? 'source captured' : 'visual only' })] }), _jsxs("div", { className: "dide-version-preview-actions", children: [_jsxs("button", { onClick: () => onOpenEvidence(activeVersion), children: [_jsx(PanelsTopLeft, { size: 11 }), "Evidence"] }), _jsxs("button", { onClick: () => onCompare(activeVersion), children: [_jsx(GitCompareArrows, { size: 11 }), "Compare"] }), _jsxs("button", { onClick: () => onRevise(activeVersion), children: [_jsx(MessageSquareText, { size: 11 }), "Revise"] })] })] }, activeVersion.id)) })] }));
}
//# sourceMappingURL=VersionRail.js.map