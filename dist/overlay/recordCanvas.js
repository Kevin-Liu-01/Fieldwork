import { capturePage } from './screenshot.js';
import { projectStroke } from './marks.js';
// Shared wall-clock origin with the local daemon, including across HMR.
const now = () => performance.timeOrigin + performance.now();
export class CanvasRecorder {
    constructor(send) {
        this.send = send;
        this.ink = [];
        this.frames = [];
        this.pending = new Set();
        this.active = false;
        this.generation = 0;
    }
    reset() {
        this.beginDrawing();
        this.active = false;
        this.generation++;
    }
    beginDrawing() {
        this.ink = [];
        this.frames = [];
    }
    mark(event) {
        this.ink.push({ ...event, at: now() });
    }
    project(strokes, page) {
        if (!strokes.length)
            return;
        const offsets = strokes.map(s => {
            const point = projectStroke(s, page).points[0];
            return [point.x - s.points[0].x, point.y - s.points[0].y];
        });
        this.mark({ type: 'project', offsets });
    }
    prepare(image, strokes, page) {
        this.project(strokes, page);
        if (!strokes.length && !this.ink.length)
            this.frames = [];
        if (this.frames.length < 16)
            this.frames.push({ at: now(), image });
    }
    submit(sendToAgent) {
        if (!this.ink.length)
            return;
        const ink = this.ink;
        const start = ink[0].at;
        this.frames.forEach((frame, i) => this.enqueue(i ? frame : { ...frame, at: start }));
        this.ink = [];
        this.frames = [];
        this.active = sendToAgent;
        return ink;
    }
    chat(page) {
        this.active = true;
        this.capture(page);
    }
    enqueue({ at, image }) {
        const generation = this.generation;
        const task = image.then(screenshot => {
            if (generation === this.generation && screenshot)
                this.send({ type: 'record-frame', at, screenshot });
        }).finally(() => this.pending.delete(task));
        this.pending.add(task);
    }
    capture(page) {
        if (!this.active || this.pending.size >= 2)
            return;
        this.enqueue({ at: now(), image: capturePage(page).catch(() => null) });
    }
    async flush() { await Promise.all(this.pending); }
    // Capture actual renders, not arbitrary code from an old revision. Exclude
    // overlay mutations and coalesce bursts of changes into a single frame.
    watch(page) {
        if (!this.active)
            return;
        let timer = 0;
        const queue = () => {
            if (!timer)
                timer = window.setTimeout(() => { timer = 0; this.capture(page); }, 115);
        };
        const observer = new MutationObserver(records => {
            if (records.some(r => {
                const node = r.target.nodeType === 1 ? r.target : r.target.parentElement;
                return node && (!node.closest('[data-design-ide]') || node.tagName === 'STYLE');
            }))
                queue();
        });
        observer.observe(page.documentElement, { childList: true, subtree: true, characterData: true, attributes: true });
        window.addEventListener('design-ide:render', queue);
        queue();
        return () => {
            clearTimeout(timer);
            observer.disconnect();
            window.removeEventListener('design-ide:render', queue);
            this.capture(page);
        };
    }
}
//# sourceMappingURL=recordCanvas.js.map