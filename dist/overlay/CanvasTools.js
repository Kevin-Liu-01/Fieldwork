import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
import { componentFor, componentName, cssSelectorFor, elementFor } from './elementPicker.js';
import { Copy, Ellipsis, Layers, Pencil, Play, SlidersHorizontal, Sparkles, X } from './StudioIcons.js';
import { canvasSpace } from './frame/canvasSpace.js';
const nativeField = 'input,textarea,select,option,[contenteditable]:not([contenteditable=false]),[role=textbox],video,audio';
const clamp = (n, lo, hi) => Math.max(lo, Math.min(n, hi));
export function CanvasTools(props) {
    const { page, selected, highlight } = props;
    const [selection, setSelection] = useState();
    const menu = useRef(null);
    const outline = useRef(null);
    const hover = useRef(null);
    const callbacks = useRef(props);
    useLayoutEffect(() => { callbacks.current = props; });
    const choose = (el, point) => {
        callbacks.current.onSelect(el);
        // With the sidebar visible the selection already has a home. Only
        // show floating actions on explicit request or with the sidebar closed.
        setSelection(callbacks.current.picking || (!point && callbacks.current.panelOpen)
            ? undefined : { selector: cssSelectorFor(el), menu: point });
    };
    const dismiss = () => setSelection(undefined);
    useLayoutEffect(() => {
        if (selection && (selection.selector !== selected || props.picking || (props.panelOpen && !selection.menu)))
            dismiss();
    }, [selected, selection, props.picking, props.panelOpen]);
    useLayoutEffect(() => {
        const view = page.defaultView;
        const space = () => canvasSpace(page);
        let hovered = null;
        let frame = 0;
        const wake = () => { if (!frame)
            frame = requestAnimationFrame(follow); };
        const move = (e) => {
            hovered = !e.buttons && e.pointerType !== 'touch' && e.target instanceof view.Element ? componentFor(e.target) : null;
            wake();
        };
        const clear = () => { hovered = null; wake(); };
        // In Select, prevent native focus/pickers before the click. Never do
        // this to editor controls or to the browser's modified-click gestures.
        const guard = (e) => {
            if (!e.isPrimary || e.button !== 0 || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey)
                return;
            if (!(e.target instanceof view.Element) || e.target.closest('[data-design-ide]'))
                return;
            if (e.target.closest(nativeField) || callbacks.current.picking)
                e.preventDefault();
            e.stopImmediatePropagation();
        };
        const pick = (e) => {
            if (!(e.target instanceof view.Element))
                return;
            if (e.target.closest('[data-design-ide]')) {
                if (!menu.current?.contains(e.target))
                    dismiss();
                return;
            }
            const context = e.type === 'contextmenu';
            if (e.shiftKey || e.metaKey || e.ctrlKey && !context || e.altKey ||
                !context && (e.button !== 0 || !e.detail || (e.detail === 1 && !view.getSelection()?.isCollapsed))) {
                dismiss();
                return;
            }
            const el = componentFor(e.target);
            if (!el) {
                dismiss();
                return;
            }
            e.preventDefault();
            e.stopImmediatePropagation();
            if (selection?.menu && !context) {
                dismiss();
                return;
            }
            clear();
            if (!context && e.detail === 2 && !callbacks.current.picking) {
                dismiss();
                view.getSelection()?.removeAllRanges();
                callbacks.current.onStyles(el);
                return;
            }
            const rect = el.getBoundingClientRect();
            choose(el, context ? space().point(e.clientX || rect.left, e.clientY || rect.bottom) : undefined);
        };
        const escape = (e) => {
            if (e.target instanceof Element && e.target.closest('[data-design-ide]') && !menu.current?.contains(e.target))
                return;
            if (e.key !== 'Escape' || callbacks.current.picking || (!selection && !selected) || (e.target instanceof view.Element && e.target.closest(nativeField)))
                return;
            e.stopPropagation();
            e.preventDefault();
            dismiss();
            if (!selection?.menu)
                callbacks.current.onSelect(null);
        };
        const double = (e) => {
            if (e.target instanceof view.Element && !e.target.closest('[data-design-ide]') && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
                e.preventDefault();
                e.stopImmediatePropagation();
            }
        };
        const blur = () => { clear(); if (page === document)
            dismiss(); };
        const outside = (e) => { if (!menu.current?.contains(e.target))
            dismiss(); };
        if (page !== document) {
            document.addEventListener('pointerdown', outside, true);
            document.addEventListener('keydown', escape, true);
        }
        view.addEventListener('pointermove', move, true);
        page.addEventListener('pointerleave', clear);
        view.addEventListener('blur', blur);
        view.addEventListener('scroll', clear, true);
        view.addEventListener('design-ide:render', wake);
        view.addEventListener('pointerdown', guard, true);
        view.addEventListener('click', pick, true);
        view.addEventListener('dblclick', double, true);
        view.addEventListener('contextmenu', pick, true);
        view.addEventListener('keydown', escape, true);
        const panel = document.querySelector('.dide-context-panel');
        const dock = document.querySelector('.dide-bottom');
        const place = (box, el) => {
            const rect = el && space().bounds(el);
            const visible = rect && rect.width && rect.height && rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
            if (box.hidden === !!visible)
                box.hidden = !visible;
            if (!visible)
                return;
            box.style.transform = 'translate3d(' + rect.left + 'px,' + rect.top + 'px,0)';
            box.style.width = rect.width + 'px';
            box.style.height = rect.height + 'px';
            box.style.borderRadius = view.getComputedStyle(el).borderRadius;
            return rect;
        };
        const follow = () => {
            frame = 0;
            const el = elementFor(selection?.selector || (highlight ? selected : null), page);
            const rect = place(outline.current, el);
            place(hover.current, !selection && hovered !== el && hovered?.isConnected ? hovered : null);
            const bar = menu.current;
            if (bar) {
                if (!rect) {
                    dismiss();
                    return;
                }
                const limit = panel?.getAttribute('aria-hidden') === 'false' ? panel.getBoundingClientRect().left : innerWidth;
                const w = bar.offsetWidth, h = bar.offsetHeight;
                const x = clamp(selection?.menu?.x ?? (rect.left + rect.width / 2 - w / 2), 20, limit - w - 10);
                const edge = dock?.getBoundingClientRect();
                const tray = dock?.querySelector('.dide-dock-stack');
                const bottom = edge && edge.width && edge.left < x + w && edge.right > x
                    ? edge.top - (tray?.offsetHeight ?? 0) - 8 : innerHeight - 8;
                bar.style.maxHeight = Math.max(72, bottom - 66) + 'px';
                const below = rect.bottom + 10;
                const above = rect.top - h - 10;
                // Keep the selected component visible. Flip before clamping at an edge.
                const y = selection?.menu
                    ? (selection.menu.y + h < bottom ? selection.menu.y : selection.menu.y - h)
                    : (below + h <= bottom || above < 66 ? below : above);
                bar.style.transform = 'translate3d(' + x + 'px,' + clamp(y, 66, bottom - h) + 'px,0)';
            }
            if (el || hovered || selection)
                wake();
        };
        follow();
        if (selection?.menu)
            menu.current?.querySelector('button')?.focus({ preventScroll: true });
        return () => {
            document.removeEventListener('pointerdown', outside, true);
            document.removeEventListener('keydown', escape, true);
            cancelAnimationFrame(frame);
            view.removeEventListener('pointermove', move, true);
            page.removeEventListener('pointerleave', clear);
            view.removeEventListener('blur', blur);
            view.removeEventListener('scroll', clear, true);
            view.removeEventListener('design-ide:render', wake);
            view.removeEventListener('pointerdown', guard, true);
            view.removeEventListener('click', pick, true);
            view.removeEventListener('dblclick', double, true);
            view.removeEventListener('contextmenu', pick, true);
            view.removeEventListener('keydown', escape, true);
        };
    }, [page, selection, highlight, selected]);
    const element = elementFor(selection?.selector, page);
    const more = !!selection?.menu;
    const act = (fn) => () => {
        dismiss();
        const current = elementFor(selection?.selector, page);
        if (current)
            fn(current);
    };
    return _jsxs(_Fragment, { children: [_jsx("div", { ref: hover, hidden: true, className: "dide-outline dide-hover", "aria-hidden": "true" }), _jsx("div", { ref: outline, hidden: true, className: "dide-outline", "aria-hidden": "true" }), selection && element && _jsxs("div", { ref: menu, className: "dide-context-actions", "data-menu": more, role: more ? 'menu' : 'toolbar', "aria-label": "Component actions", onKeyDown: event => {
                    if (event.key === 'Tab' && more) {
                        dismiss();
                        return;
                    }
                    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(event.key))
                        return;
                    event.preventDefault();
                    const list = Array.from(event.currentTarget.querySelectorAll('button'));
                    const index = list.indexOf(document.activeElement);
                    list[(index + list.length + (['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : -1)) % list.length].focus();
                }, children: [more && _jsx("strong", { children: componentName(element) }), props.onAsk && _jsxs("button", { role: more ? 'menuitem' : undefined, className: "dide-ask", onClick: act(props.onAsk), children: [_jsx(Sparkles, { size: 16 }), "Ask AI"] }), _jsxs("button", { role: more ? 'menuitem' : undefined, onClick: act(props.onStyles), children: [_jsx(SlidersHorizontal, { size: 15 }), "Edit styles"] }), _jsxs("button", { role: more ? 'menuitem' : undefined, onClick: act(props.onDraw), children: [_jsx(Pencil, { size: 15 }), "Draw"] }), more ? _jsxs(_Fragment, { children: [componentFor(element.parentElement) && _jsxs("button", { role: "menuitem", onClick: act(el => choose(el.parentElement)), children: [_jsx(Layers, { size: 16 }), "Select parent"] }), _jsxs("button", { role: "menuitem", onClick: act(async (el) => {
                                    try {
                                        await navigator.clipboard.writeText(cssSelectorFor(el));
                                        props.notice('Selector copied');
                                    }
                                    catch {
                                        props.notice('Clipboard unavailable');
                                    }
                                }), children: [_jsx(Copy, { size: 16 }), "Copy selector"] }), _jsxs("button", { role: "menuitem", onClick: act(props.onPreview), children: [_jsx(Play, { size: 16 }), "Preview website"] })] }) : _jsxs(_Fragment, { children: [_jsx("button", { "aria-label": "More component actions", onClick: event => {
                                    const r = event.currentTarget.getBoundingClientRect();
                                    setSelection({ ...selection, menu: { x: r.left, y: r.bottom } });
                                }, children: _jsx(Ellipsis, { size: 16 }) }), _jsx("button", { "aria-label": "Deselect component", onClick: () => { dismiss(); props.onSelect(null); }, children: _jsx(X, { size: 15 }) })] })] })] });
}
//# sourceMappingURL=CanvasTools.js.map