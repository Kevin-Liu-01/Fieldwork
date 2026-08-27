// Element picker: hover-highlight any element on the page, click to select.
// Ignores Fieldwork's own UI, including the legacy marker during migration.
/** Build a short, reasonably-unique CSS selector for an element. */
export function cssSelectorFor(el) {
    if (el.id)
        return `#${CSS.escape(el.id)}`;
    const parts = [];
    let node = el;
    while (node && node !== document.body && parts.length < 4) {
        let part = node.tagName.toLowerCase();
        const stableClasses = Array.from(node.classList)
            .filter((c) => !/[[\]:\\/]/.test(c)) // skip tailwind arbitrary/variant classes
            .slice(0, 2);
        if (stableClasses.length)
            part += '.' + stableClasses.map((c) => CSS.escape(c)).join('.');
        const parent = node.parentElement;
        if (parent) {
            const siblings = Array.from(parent.children).filter((s) => s.tagName === node.tagName);
            if (siblings.length > 1)
                part += `:nth-of-type(${siblings.indexOf(node) + 1})`;
        }
        parts.unshift(part);
        if (node.id) {
            parts[0] = `#${CSS.escape(node.id)}`;
            break;
        }
        node = node.parentElement;
    }
    return parts.join(' > ');
}
export class ElementPicker {
    constructor() {
        this.active = false;
        this.onPick = null;
        this.onCancel = null;
        this.handleMove = (e) => {
            const el = this.targetAt(e);
            if (!el) {
                this.highlight.style.display = 'none';
                this.label.style.display = 'none';
                return;
            }
            const rect = el.getBoundingClientRect();
            Object.assign(this.highlight.style, {
                display: 'block',
                top: `${rect.top}px`,
                left: `${rect.left}px`,
                width: `${rect.width}px`,
                height: `${rect.height}px`
            });
            this.label.textContent = cssSelectorFor(el);
            Object.assign(this.label.style, {
                display: 'block',
                top: `${Math.max(4, rect.top - 22)}px`,
                left: `${Math.max(4, rect.left)}px`
            });
        };
        this.handleClick = (e) => {
            const el = this.targetAt(e);
            if (!el)
                return;
            e.preventDefault();
            e.stopPropagation();
            const picked = { element: el, selector: cssSelectorFor(el) };
            this.stop();
            this.onPick?.(picked);
        };
        this.handleKey = (e) => {
            if (e.key === 'Escape') {
                this.stop();
                this.onCancel?.();
                return;
            }
            if (e.key === 'Enter' && document.activeElement instanceof HTMLElement && !document.activeElement.closest('[data-fieldwork], [data-design-ide]')) {
                e.preventDefault();
                const element = document.activeElement;
                const picked = { element, selector: cssSelectorFor(element) };
                this.stop();
                this.onPick?.(picked);
            }
        };
        this.highlight = document.createElement('div');
        this.highlight.setAttribute('data-fieldwork', 'highlight');
        Object.assign(this.highlight.style, {
            position: 'fixed',
            pointerEvents: 'none',
            border: '1px solid #ff643f',
            background: 'rgba(255, 100, 63, 0.08)',
            borderRadius: '6px',
            zIndex: '2147483645',
            display: 'none',
            transition: 'top 60ms ease-out, left 60ms ease-out, width 60ms ease-out, height 60ms ease-out'
        });
        this.label = document.createElement('div');
        this.label.setAttribute('data-fieldwork', 'highlight-label');
        Object.assign(this.label.style, {
            position: 'fixed',
            pointerEvents: 'none',
            background: '#f7f6f2',
            color: '#1c1c1a',
            border: '1px solid rgba(28, 28, 26, 0.2)',
            font: '600 11px/1.4 Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            padding: '4px 7px',
            borderRadius: '6px',
            zIndex: '2147483646',
            display: 'none',
            maxWidth: '60vw',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
        });
    }
    start(onPick, onCancel) {
        if (this.active)
            return;
        this.active = true;
        this.onPick = onPick;
        this.onCancel = onCancel ?? null;
        document.body.appendChild(this.highlight);
        document.body.appendChild(this.label);
        document.addEventListener('mousemove', this.handleMove, true);
        document.addEventListener('click', this.handleClick, true);
        document.addEventListener('keydown', this.handleKey, true);
        document.body.style.cursor = 'crosshair';
    }
    stop() {
        if (!this.active)
            return;
        this.active = false;
        this.highlight.remove();
        this.label.remove();
        document.removeEventListener('mousemove', this.handleMove, true);
        document.removeEventListener('click', this.handleClick, true);
        document.removeEventListener('keydown', this.handleKey, true);
        document.body.style.cursor = '';
    }
    targetAt(e) {
        const el = document.elementFromPoint(e.clientX, e.clientY);
        if (!(el instanceof HTMLElement))
            return null;
        if (el.closest('[data-fieldwork], [data-design-ide]'))
            return null;
        return el;
    }
}
//# sourceMappingURL=elementPicker.js.map