import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { ArrowUp, Check, Copy, Eye, MousePointer2, RotateCcw, Scan, X, Palette, Type, Pencil, Code, FontSize, Tracking, Leading, Corner, InsetX, InsetY } from './StudioIcons.js';
import { cssSelectorFor } from './elementPicker.js';
import { previewCSS, rgbHex } from './liveStyles.js';
const controls = [
    ['font-size', 'Size', 1, 180, 1],
    ['letter-spacing', 'Tracking', -12, 24, 0.1],
    ['line-height', 'Line height', 1, 200, 1],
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
export function StyleEditor({ page: document, selector, drafts, original, onCompare, onChange, onHandoff, onPick }) {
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
    const css = previewCSS(drafts);
    return _jsxs("section", { className: "dide-section dide-editor", children: [_jsxs("div", { className: "dide-section-head", children: [_jsxs("h3", { children: [_jsx(Code, { size: 17 }), el.tagName.toLowerCase(), " ", _jsxs("small", { children: [Math.round(rect.width), " \u00D7 ", Math.round(rect.height)] })] }), el.parentElement && el.parentElement !== document.body && _jsxs("button", { onClick: () => onPick(el.parentElement), children: [_jsx(ArrowUp, { size: 14 }), "Parent"] })] }), _jsx("code", { className: "dide-selector", children: selector }), _jsx("div", { className: "dide-grid-2", children: ['color', 'background-color'].map((key, i) => {
                    const color = edits[key] ?? rgbHex(computed.getPropertyValue(key));
                    return _jsxs("label", { className: "dide-paint", children: [_jsx("input", { type: "color", "aria-label": i ? 'Fill color' : 'Text color', value: color || '#ffffff', onChange: e => onChange(key, e.target.value) }), _jsxs("span", { children: [i ? 'Fill' : 'Text', _jsx("b", { children: color || 'None' })] })] }, key);
                }) }), controls.map(([key, label, min, max, step]) => {
                const Icon = { 'font-size': FontSize, 'letter-spacing': Tracking, 'line-height': Leading, 'border-radius': Corner, 'padding-inline': InsetX, 'padding-block': InsetY }[key];
                const parsed = parseFloat(edits[key] ?? computed.getPropertyValue(key));
                const value = Number.isFinite(parsed) ? +parsed.toFixed(1) : key === 'line-height' ? Math.round(parseFloat(computed.fontSize) * 1.2) : 0;
                return _jsxs("div", { className: "dide-scrub", "data-edited": !!edits[key], children: [_jsxs("span", { children: [_jsx(Icon, { size: 15 }), label] }), _jsx("input", { type: "range", "aria-label": label, min: min, max: Math.max(max, value), step: step, value: value, style: { '--fill': (value - min) / (Math.max(max, value) - min) * 100 + '%' }, onChange: e => onChange(key, e.target.value + 'px') }), _jsx("button", { title: 'Reset ' + label, disabled: !edits[key], onClick: () => onChange(key), children: value })] }, key);
            }), _jsxs("div", { className: "dide-btn-row", children: [_jsxs("button", { "aria-pressed": original, disabled: !css, onClick: () => onCompare(!original), children: [original ? _jsx(Pencil, { size: 14 }) : _jsx(Eye, { size: 14 }), original ? 'Show edits' : 'Original'] }), _jsxs("button", { disabled: !drafts[selector], onClick: () => onChange(), children: [_jsx(RotateCcw, { size: 14 }), "Reset"] })] }), css && _jsxs("div", { className: "dide-preview-actions", children: [_jsxs("span", { className: "dide-meta", children: ["Preview only \u00B7 ", Object.keys(drafts).length, " edited"] }), _jsxs("div", { className: "dide-btn-row", children: [_jsxs("button", { onClick: async () => {
                                    try {
                                        await navigator.clipboard.writeText(css);
                                        setCopy('Copied');
                                    }
                                    catch {
                                        setCopy('Select CSS');
                                    }
                                }, children: [copy === 'Copied' ? _jsx(Check, { size: 14 }) : _jsx(Copy, { size: 14 }), copy || 'Copy CSS'] }), _jsxs("button", { className: "dide-btn", onClick: () => onHandoff(css), children: [_jsx(Pencil, { size: 14 }), "Draft prompt"] })] }), copy === 'Select CSS' && _jsx("textarea", { readOnly: true, value: css, onFocus: e => e.target.select() })] })] });
}
//# sourceMappingURL=StyleEditor.js.map