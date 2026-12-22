import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { clampSize, limits } from './viewport.js';
// The I is the upright of the D. The three arms of the E share its bowl.
export function IdeMark({ size = 24 }) {
    return _jsxs("svg", { className: "dide-monogram", width: size * 1.25, height: size, viewBox: "0 0 32 24", fill: "currentColor", "aria-hidden": "true", children: [_jsx("path", { d: "M1 2.6 5.8 1v22L1 21.4z" }), _jsx("path", { className: "dide-rays", d: "M8.3 1H32l-3 4.8H12zM16 9.6H29l-3 4.8H16zM12 18.2H32L29 23H8.3z" }), _jsx("path", { d: "M8.3 1a11 11 0 0 1 0 22v-4.8a6.2 6.2 0 0 0 0-12.4z" })] });
}
export function CanvasRulers({ page, width, height, scale, onResize }) {
    const ref = React.useRef(null);
    React.useEffect(() => {
        const root = ref.current;
        const move = (event) => {
            const bounds = root.getBoundingClientRect();
            root.style.setProperty('--x', event.clientX - bounds.left + 'px');
            root.style.setProperty('--y', event.clientY - bounds.top + 'px');
        };
        const view = page.defaultView;
        const inside = (event) => {
            root.style.setProperty('--x', event.clientX * scale + 'px');
            root.style.setProperty('--y', event.clientY * scale + 'px');
        };
        window.addEventListener('pointermove', move, { passive: true });
        if (view && view !== window)
            view.addEventListener('pointermove', inside, { passive: true });
        return () => {
            window.removeEventListener('pointermove', move);
            view?.removeEventListener('pointermove', inside);
        };
    }, [page, scale]);
    const interval = scale >= .5 ? 100 : scale >= .25 ? 200 : scale >= .1 ? 500 : 1000;
    return _jsx("div", { ref: ref, className: "dide-rulers", children: ['width', 'height'].map(axis => {
            const x = axis === 'width';
            const value = x ? width : height;
            return _jsxs("div", { className: x ? 'dide-x' : 'dide-y', tabIndex: 0, role: "slider", title: 'Drag to resize ' + axis + ' · Shift + arrows for 10 px', "aria-label": 'Viewport ' + axis, "aria-orientation": x ? 'horizontal' : 'vertical', "aria-valuemin": Math.min(limits.min, value), "aria-valuemax": Math.max(limits.max, value), "aria-valuenow": value, "aria-valuetext": value + ' pixels', style: { width: value * scale, '--interval': interval * scale + 'px' }, onPointerDown: event => {
                    if (!event.isPrimary || event.button !== 0)
                        return;
                    event.preventDefault();
                    event.currentTarget.focus({ preventScroll: true });
                    const rect = event.currentTarget.getBoundingClientRect();
                    const offset = x ? event.clientX - rect.left : event.clientY - rect.top;
                    const start = value * scale - offset < 22 ? value : clampSize(offset / scale);
                    onResize(axis, start, event);
                }, onKeyDown: event => {
                    const step = event.shiftKey ? 10 : 1;
                    const keys = { ArrowRight: step, ArrowDown: step, ArrowLeft: -step, ArrowUp: -step,
                        Home: limits.min - value, End: limits.max - value };
                    if (typeof keys[event.key] !== 'number')
                        return;
                    event.preventDefault();
                    event.stopPropagation();
                    onResize(axis, clampSize(value + keys[event.key]));
                }, children: [Array.from({ length: Math.ceil(value / interval) }, (_, i) => _jsx("span", { "aria-hidden": true, children: i ? i * interval : '' }, interval * scale + ':' + i)), _jsx("i", { "aria-hidden": true }), _jsx("b", { "aria-hidden": true })] }, axis);
        }) });
}
//# sourceMappingURL=FrameChassis.js.map