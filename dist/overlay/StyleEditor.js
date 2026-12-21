import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { ArrowUp, Check, Copy, Eye, MousePointer2, RotateCcw, Scan, X, Palette, Type, Pencil, Code, ChevronDown, FontSize, Tracking, Leading, Corner, InsetX, InsetY } from './StudioIcons.js';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FRAME_FADE, FRAME_REDUCED } from './frame/frame-motion.js';
import { Paint } from './Paint.js';
import { StyleRules } from './StyleRules.js';
import { ElementAudit, checksFor } from './ElementAudit.js';
import { cssSelectorFor } from './elementPicker.js';
import { previewCSS, rgbHex } from './liveStyles.js';
const controls = [
    ['font-size', 'Size', 1, 180, 1],
    ['letter-spacing', 'Tracking', -12, 24, 0.1],
    ['line-height', 'Line height', 1, 200, 1],
    ['gap', 'Gap', 0, 160, 1],
    ['border-radius', 'Radius', 0, 100, 1],
    ['padding-inline', 'Inset X', 0, 120, 1],
    ['padding-block', 'Inset Y', 0, 120, 1],
];
function scanPage(document) {
    const colors = new Map(), type = new Map();
    function add(group, key, el) {
        if (!key)
            return;
        if (!group.has(key))
            group.set(key, []);
        const elements = group.get(key);
        if (elements.at(-1) !== el)
            elements.push(el);
    }
    for (const el of document.body.querySelectorAll('*')) {
        if (!(el instanceof document.defaultView.HTMLElement) || el.closest('[data-design-ide]') || !el.getClientRects().length)
            continue;
        const style = getComputedStyle(el);
        if (style.visibility !== 'visible')
            continue;
        add(colors, rgbHex(style.backgroundColor), el);
        if (!Array.from(el.childNodes).some(child => child.nodeType === Node.TEXT_NODE && child.textContent?.trim()))
            continue;
        add(colors, rgbHex(style.color), el);
        add(type, [style.fontFamily.split(',')[0].replace(/['"]/g, ''), style.fontSize, style.fontWeight].join(' · '), el);
    }
    return { colors, type };
}
export function PageStyles({ onPick, page }) {
    const [styles, setStyles] = useState(() => scanPage(page));
    useEffect(() => {
        const view = page.defaultView;
        let timer;
        const refresh = () => { clearTimeout(timer); timer = window.setTimeout(() => setStyles(scanPage(page)), 100); };
        refresh();
        view.addEventListener('resize', refresh);
        return () => { clearTimeout(timer); view.removeEventListener('resize', refresh); };
    }, [page]);
    const [key, setKey] = useState('');
    const elements = styles.colors.get(key) ?? styles.type.get(key);
    const colors = [...styles.colors].sort((a, b) => b[1].length - a[1].length);
    const fonts = [...styles.type].sort(([a], [b]) => parseFloat(b.split(' · ')[1]) - parseFloat(a.split(' · ')[1]));
    function choose(next) { setKey(next === key ? '' : next); }
    const matches = elements && _jsxs("div", { className: "dide-matches", children: [_jsxs("div", { className: "dide-section-head", children: [_jsxs("strong", { children: [elements.length, " matching"] }), _jsx("button", { onClick: () => setKey(''), "aria-label": "Close matches", children: _jsx(X, { size: 14 }) })] }), elements.map((el, i) => _jsxs("button", { onClick: () => el.isConnected ? onPick(el) : setStyles(scanPage(page)), children: [_jsx("span", { children: el.tagName.toLowerCase() }), _jsx("b", { children: el.innerText?.trim() || cssSelectorFor(el) }), _jsx(MousePointer2, { size: 13 })] }, i))] });
    return _jsxs("section", { className: "dide-section", children: [_jsxs("div", { className: "dide-section-head", children: [_jsxs("h3", { children: [_jsx(Palette, { size: 16 }), "Page palette"] }), _jsx("button", { title: "Rescan page styles", "aria-label": "Rescan page styles", onClick: () => { setStyles(scanPage(page)); setKey(''); }, children: _jsx(Scan, { size: 15 }) })] }), _jsx("div", { className: "dide-palette", children: colors.map(([color, els]) => _jsx("button", { style: { background: color }, "aria-pressed": key === color, title: color + ' · ' + els.length + ' elements', "aria-label": 'Find ' + color, onClick: () => choose(color) }, color)) }), key.startsWith('#') && matches, _jsxs("div", { className: "dide-section-head", children: [_jsxs("h3", { children: [_jsx(Type, { size: 16 }), "Typography"] }), _jsxs("span", { className: "dide-meta", children: [fonts.length, " styles"] })] }), !key.startsWith('#') && matches, _jsx("div", { className: "dide-fonts", children: fonts.map(([name, els]) => {
                    const [family, size, weight] = name.split(' · ');
                    return _jsxs("button", { "aria-pressed": key === name, onClick: () => choose(name), title: name, children: [_jsx("strong", { style: { fontFamily: family, fontWeight: weight }, children: "Aa" }), _jsx("span", { children: family }), _jsx("small", { children: weight }), _jsx("b", { children: size })] }, name);
                }) })] });
}
export function StyleEditor({ onCode, audit, onFix, refresh: recheck, page: document, selector, drafts, original, onCompare, onChange, onHandoff, onPick }) {
    const [expanded, setExpanded] = useState(false);
    const reduced = useReducedMotion();
    const [copy, setCopy] = useState('');
    const [, refresh] = useState(0);
    useEffect(() => {
        const resize = () => refresh(r => r + 1);
        const window = document.defaultView;
        window.addEventListener('resize', resize);
        return () => window.removeEventListener('resize', resize);
    }, [document]);
    useEffect(() => {
        if (!copy)
            return;
        const id = setTimeout(() => setCopy(''), 1800);
        return () => clearTimeout(id);
    }, [copy]);
    const el = document.querySelector(selector);
    if (!el || el.closest('[data-design-ide]'))
        return _jsx("p", { children: "Selection lost. Pick another element." });
    const rect = el.getBoundingClientRect();
    const computed = getComputedStyle(el);
    const edits = drafts[selector] ?? {};
    const css = previewCSS({ [selector]: edits });
    const text = el.matches('button,input,select,textarea,a,label') || [...el.childNodes].some(node => node.nodeType === 3 && node.textContent?.trim());
    const media = el.matches('img,picture,video,iframe,canvas');
    const layout = /flex|grid/.test(computed.display);
    const checks = checksFor(el, audit);
    const count = checks.filter(c => c.status === 'review').length;
    return _jsxs("section", { className: "dide-section dide-editor", children: [_jsxs("div", { className: "dide-section-head", children: [_jsxs("h3", { children: [_jsx(Code, { size: 17 }), el.tagName.toLowerCase(), " ", _jsxs("small", { children: [Math.round(rect.width), " \u00D7 ", Math.round(rect.height)] })] }), el.parentElement && el.parentElement !== document.body && _jsxs("button", { onClick: () => onPick(el.parentElement), children: [_jsx(ArrowUp, { size: 14 }), "Parent"] })] }), _jsx("code", { className: "dide-selector", title: selector, children: selector }), _jsxs("div", { className: "dide-diagnostics", children: [_jsxs("button", { className: "dide-audit-jump", "aria-expanded": expanded, onClick: () => setExpanded(!expanded), children: [_jsx(Scan, { size: 15 }), "Element checks", _jsx("span", { "data-review": !!count, children: count ? count + ' to review' : 'No flags' }), _jsx(ChevronDown, { size: 14 })] }), _jsx(AnimatePresence, { initial: false, children: expanded && _jsx(motion.div, { initial: { height: 0, opacity: 0 }, animate: { height: 'auto', opacity: 1 }, exit: { height: 0, opacity: 0 }, transition: reduced ? FRAME_REDUCED : FRAME_FADE, style: { overflow: 'hidden' }, children: _jsx(ElementAudit, { checks: checks, fix: onFix, code: onCode, refresh: recheck }) }) })] }), _jsx(Paint, { el: el, edits: edits, change: onChange }), _jsxs("div", { className: "dide-quick-props", children: [media && _jsxs("label", { children: ["Object fit", _jsx("select", { value: computed.objectFit, onChange: e => onChange('object-fit', e.target.value), children: ['contain', 'cover', 'fill', 'none', 'scale-down'].map(fit => _jsx("option", { children: fit }, fit)) })] }), controls.filter(([key]) => key === 'gap' ? layout : key === 'border-radius' || key.startsWith('padding') ? !media || key === 'border-radius' : text).map(([key, label, min, max, step]) => {
                        const Icon = { 'gap': Tracking, 'font-size': FontSize, 'letter-spacing': Tracking, 'line-height': Leading, 'border-radius': Corner, 'padding-inline': InsetX, 'padding-block': InsetY }[key];
                        const parsed = parseFloat(edits[key] ?? computed.getPropertyValue(key));
                        const value = Number.isFinite(parsed) ? +parsed.toFixed(1) : key === 'line-height' ? Math.round(parseFloat(computed.fontSize) * 1.2) : 0;
                        return _jsxs("div", { className: "dide-scrub", "data-edited": !!edits[key], children: [_jsxs("span", { children: [_jsx(Icon, { size: 15 }), label] }), _jsx("input", { type: "range", "aria-label": label, min: min, max: Math.max(max, value), step: step, value: value, style: { '--fill': (value - min) / (Math.max(max, value) - min) * 100 + '%' }, onChange: e => onChange(key, e.target.value + 'px') }), _jsx("button", { title: 'Reset ' + label, disabled: !edits[key], onClick: () => onChange(key), children: value })] }, key);
                    })] }), _jsx(StyleRules, { el: el, edits: edits, change: onChange }), css && _jsxs("div", { className: "dide-preview-actions", children: [_jsxs("div", { className: "dide-btn-row", children: [_jsxs("button", { "aria-pressed": original, onClick: () => onCompare(!original), children: [original ? _jsx(Pencil, { size: 14 }) : _jsx(Eye, { size: 14 }), original ? 'Show edits' : 'Original'] }), _jsx("button", { "aria-label": "Reset", title: "Reset this element", onClick: () => onChange(), children: _jsx(RotateCcw, { size: 14 }) }), _jsxs("button", { onClick: async () => {
                                    try {
                                        await navigator.clipboard.writeText(css);
                                        setCopy('Copied');
                                    }
                                    catch {
                                        setCopy('Select CSS');
                                    }
                                }, children: [copy === 'Copied' ? _jsx(Check, { size: 14 }) : _jsx(Copy, { size: 14 }), copy || 'Copy CSS'] }), _jsxs("button", { className: "dide-btn", title: "Draft prompt", "aria-label": "Draft prompt", onClick: () => onHandoff(css), children: [_jsx(Pencil, { size: 14 }), "Prompt"] })] }), copy === 'Select CSS' && _jsx("textarea", { readOnly: true, value: css, onFocus: e => e.target.select() })] })] });
}
//# sourceMappingURL=StyleEditor.js.map