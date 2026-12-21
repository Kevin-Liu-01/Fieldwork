import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { HexAlphaColorPicker } from 'react-colorful';
import { contrast, solidSurface } from '../elementChecks.js';
import { hexColor, validValue } from './ruleReader.js';
import { X } from './StudioIcons.js';
export function Paint({ el, edits, change }) {
    const [open, setOpen] = useState('');
    const [input, setInput] = useState();
    const styles = el.ownerDocument.defaultView.getComputedStyle(el);
    const palette = el.matches('img,video,canvas,picture,iframe') ? [['background-color', 'Fill'], ['border-color', 'Border']] :
        [['color', 'Text'], ['background-color', 'Fill']];
    const resolved = (key) => hexColor(edits[key] ?? '') || hexColor(styles.getPropertyValue(key));
    const hex = resolved(open);
    const alpha = hex.length === 9 ? Math.round(parseInt(hex.slice(-2), 16) * 100 / 255) : 100;
    const ratio = contrast(styles.color, solidSurface(el) ?? '');
    const set = (value) => { setInput(undefined); change(open, value); };
    return _jsxs("div", { children: [_jsx("div", { className: "dide-grid-2", children: palette.map(([key, label]) => {
                    const color = resolved(key);
                    return _jsxs("button", { className: "dide-paint", "aria-label": label + ' color', "aria-expanded": open === key, onClick: () => { setInput(undefined); setOpen(key === open ? '' : key); }, children: [_jsx("i", { children: _jsx("i", { style: { backgroundColor: color } }) }), _jsxs("span", { children: [label, _jsx("b", { children: color.endsWith('00') && color.length === 9 ? 'None' : color.toUpperCase() || 'Custom' })] })] }, key);
                }) }), open && _jsxs("div", { className: "dide-color-edit", children: [_jsx(HexAlphaColorPicker, { color: hex || '#000000ff', onChange: color => {
                            // Dragging out of transparent black should paint something visible.
                            const opaque = alpha === 0 && hex.slice(0, 7) !== color.slice(0, 7);
                            set(opaque || color.endsWith('ff') ? color.slice(0, 7) : color);
                        } }, open), _jsxs("div", { children: [_jsx("input", { "aria-label": "Choose color", type: "color", value: hex.slice(0, 7) || '#000000', onChange: e => set(e.target.value + (alpha === 0 ? '' : hex.slice(7))) }), _jsx("input", { className: "dide-input", "aria-label": "Color value", value: input ?? edits[open] ?? hex, onFocus: e => e.target.select(), "aria-invalid": input !== undefined && !validValue(open, input), placeholder: "#RRGGBB", onChange: e => {
                                    const value = e.target.value;
                                    setInput(value);
                                    if (validValue(open, value))
                                        change(open, value);
                                }, onBlur: () => setInput(undefined), onKeyDown: e => { if (e.key === 'Enter')
                                    e.currentTarget.blur(); } }), _jsxs("label", { children: [_jsx("input", { "aria-label": "Color opacity", type: "number", value: alpha, min: "0", max: "100", onFocus: e => e.target.select(), onChange: e => { if (e.target.value && e.target.validity.valid)
                                            set((hex.slice(0, 7) || '#000000') + Math.round(+e.target.value * 255 / 100).toString(16).padStart(2, '0')); } }), "%"] }), _jsx("button", { "aria-label": "Close color editor", onClick: () => setOpen(''), children: _jsx(X, { size: 14 }) })] }), open !== 'border-color' && _jsxs("div", { className: "dide-contrast", children: [_jsx("span", { children: "Text contrast" }), _jsx("b", { children: ratio ? ratio.toFixed(2) + ':1' : 'Check visually' })] })] })] });
}
//# sourceMappingURL=Paint.js.map