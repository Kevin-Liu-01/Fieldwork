// DOM events and screenshots use page CSS pixels. Menus and agent overlays
// live in the editor document, outside the scaled same-origin frame.
export function canvasSpace(page) {
    const view = page.defaultView;
    const frame = view?.frameElement;
    const rect = frame?.getBoundingClientRect();
    const sx = rect && view ? rect.width / view.innerWidth : 1;
    const sy = rect && view ? rect.height / view.innerHeight : 1;
    const left = rect?.left ?? 0, top = rect?.top ?? 0;
    const point = (x, y) => ({ x: left + x * sx, y: top + y * sy });
    function bounds(el) {
        const b = el.getBoundingClientRect();
        const x1 = Math.max(0, b.left), y1 = Math.max(0, b.top);
        const x2 = Math.min(view?.innerWidth ?? 0, b.right), y2 = Math.min(view?.innerHeight ?? 0, b.bottom);
        if (x1 >= x2 || y1 >= y2)
            return;
        const p = point(x1, y1), q = point(x2, y2);
        return new DOMRect(p.x, p.y, q.x - p.x, q.y - p.y);
    }
    return { point, bounds, scale: sx };
}
export function inkPoint(canvas, x, y) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: Math.max(0, Math.min(canvas.width - 1, (x - rect.left) * canvas.width / rect.width)),
        y: Math.max(0, Math.min(canvas.height - 1, (y - rect.top) * canvas.height / rect.height))
    };
}
export function pageViewport(page) {
    const { innerWidth: width, innerHeight: height, scrollX, scrollY } = page.defaultView;
    return { width, height, scrollX, scrollY };
}
//# sourceMappingURL=canvasSpace.js.map