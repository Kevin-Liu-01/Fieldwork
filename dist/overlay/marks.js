import { componentFor, cssSelectorFor } from './elementPicker.js';
export function anchorStroke(stroke, page) {
    const { selector } = locate(stroke, page);
    const rect = selector ? page.querySelector(selector)?.getBoundingClientRect() : undefined;
    const { scrollX: x, scrollY: y } = page.defaultView;
    stroke.anchor = { selector: selector ?? '', left: rect?.left ?? 0, top: rect?.top ?? 0, x, y };
}
export function projectStroke(stroke, page) {
    const a = stroke.anchor;
    if (!a)
        return stroke;
    const rect = a.selector ? page.querySelector(a.selector)?.getBoundingClientRect() : undefined;
    const dx = rect ? rect.left - a.left : a.x - page.defaultView.scrollX;
    const dy = rect ? rect.top - a.top : a.y - page.defaultView.scrollY;
    return { ...stroke, points: stroke.points.map(p => ({ x: p.x + dx, y: p.y + dy })) };
}
export function paint(ctx, stroke) {
    const { points, tool } = stroke;
    const a = points[0], b = points[points.length - 1];
    ctx.strokeStyle = stroke.color;
    ctx.lineWidth = 3;
    ctx.lineJoin = ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    if (tool === 'box')
        ctx.rect(a.x, a.y, b.x - a.x, b.y - a.y);
    else if (tool === 'arrow') {
        ctx.lineTo(b.x, b.y);
        const angle = Math.atan2(b.y - a.y, b.x - a.x);
        for (const offset of [-0.52, 0.52]) {
            ctx.moveTo(b.x, b.y);
            ctx.lineTo(b.x - 15 * Math.cos(angle + offset), b.y - 15 * Math.sin(angle + offset));
        }
    }
    else {
        for (const p of points)
            ctx.lineTo(p.x, p.y);
        if (points.length === 1)
            ctx.lineTo(a.x + .1, a.y);
    }
    ctx.stroke();
}
export function locate(stroke, document = window.document) {
    const { points, tool } = stroke;
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    for (const { x, y } of points) {
        left = Math.min(left, x);
        top = Math.min(top, y);
        right = Math.max(right, x);
        bottom = Math.max(bottom, y);
    }
    const target = tool === 'arrow' ? points[points.length - 1] : { x: (left + right) / 2, y: (top + bottom) / 2 };
    const stack = document.elementsFromPoint(target.x, target.y);
    let el = componentFor(stack.find(node => !node.closest('[data-design-ide]')) ?? null);
    // A box around a group should identify its container, not a child at its center.
    if (tool === 'box' && right - left > 8 && bottom - top > 8) {
        for (const candidate of stack) {
            if (!(candidate instanceof document.defaultView.HTMLElement) || candidate.closest('[data-design-ide]'))
                continue;
            const rect = candidate.getBoundingClientRect();
            if (rect.width >= (right - left) * .8 && rect.height >= (bottom - top) * .8 && rect.width < (right - left) * 1.8 && rect.height < (bottom - top) * 1.8) {
                el = componentFor(candidate);
                break;
            }
        }
    }
    return {
        tool, selector: el ? cssSelectorFor(el) : '',
        x: Math.round(left), y: Math.round(top), width: Math.round(right - left), height: Math.round(bottom - top)
    };
}
//# sourceMappingURL=marks.js.map