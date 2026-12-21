import { compactRecording } from './replayClock.js';
// One ordered project journal, independent of WebSocket reconnects. Never
// append reconnect snapshots: those are state synchronization, not new edits.
export const stamp = () => performance.timeOrigin + performance.now();
const limit = 48 * 1024 * 1024;
export class Recorder {
    constructor() {
        this.events = [];
        this.bytes = 0;
        this.frames = 0;
        this.incomplete = false;
        this.lastImage = '';
        this.lastPage = '';
        this.scripts = {};
    }
    hasSources() { return Object.keys(this.scripts).length > 0; }
    script(file, text) {
        if (file in this.scripts || Object.keys(this.scripts).length >= 32)
            return;
        const size = Buffer.byteLength(JSON.stringify(text));
        if (this.bytes + size > limit) {
            this.incomplete = true;
            return;
        }
        this.bytes += size;
        this.scripts[file] = text;
    }
    reset() {
        this.events = [];
        this.bytes = this.frames = 0;
        this.incomplete = false;
        this.lastImage = '';
        this.lastPage = '';
        this.scripts = {};
    }
    add(event) {
        if (this.bytes >= limit || this.events.length >= 100000) {
            this.incomplete = true;
            return;
        }
        const bytes = Buffer.byteLength(JSON.stringify(event));
        if (this.bytes + bytes > limit) {
            this.incomplete = true;
            return;
        }
        this.bytes += bytes;
        this.events.push(event.type === 'agent-artifacts' ? { ...event, artifacts: [...event.artifacts] } : event);
    }
    agent(event) {
        if (event.type === 'agent-done') {
            this.add({ type: event.type, at: stamp(), content: event.content, artifacts: event.artifacts, saved: event.saved });
        }
        else if (event.type === 'agent-chunk' || event.type === 'agent-activity' || event.type === 'agent-writing' ||
            event.type === 'agent-append' || event.type === 'agent-edit' || event.type === 'agent-error' ||
            event.type === 'agent-styles' || event.type === 'agent-artifacts') {
            this.add({ ...event, at: stamp() });
        }
    }
    ink(events) {
        if (!Array.isArray(events))
            return;
        const now = stamp();
        for (const e of events) {
            if (!e || !Number.isFinite(e.at) || e.at > now + 1000 || e.at < now - 86400000)
                continue;
            const at = e.at;
            if (e.type === 'down' || e.type === 'move') {
                if (!Number.isFinite(e.x) || !Number.isFinite(e.y))
                    continue;
                if (e.type === 'move')
                    this.add({ type: e.type, x: e.x, y: e.y, at });
                else if (['box', 'pen', 'arrow'].includes(e.tool) && typeof e.color === 'string')
                    this.add({ type: e.type, x: e.x, y: e.y, tool: e.tool, color: e.color, at });
            }
            else if (e.type === 'project' && Array.isArray(e.offsets) &&
                e.offsets.every(p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite)))
                this.add({ type: e.type, at, offsets: e.offsets });
            else if (e.type === 'up' || e.type === 'redo' || e.type === 'undo')
                this.add({ type: e.type, at });
        }
        this.add({ type: 'clear', at: now });
    }
    page(at, page) {
        const now = stamp();
        if (!page || !Number.isFinite(at) || at > now + 1000 || at < now - 86400000 ||
            ![page.width, page.height].every(v => Number.isInteger(v) && v > 0 && v <= 16384) ||
            ![page.x, page.y].every(Number.isFinite) || typeof page.path !== 'string' ||
            [page.scripts, page.components].some(list => list !== undefined && (!Array.isArray(list) || list.length > 32 ||
                !list.every(file => typeof file === 'string' && /\.[jt]sx?$/.test(file)))) ||
            typeof page.html !== 'string' || !Array.isArray(page.sheets) ||
            !page.sheets.every(s => s && [s.file, s.css, s.media].every(v => typeof v === 'string')))
            return;
        const key = JSON.stringify(page);
        if (key === this.lastPage)
            return;
        const size = Buffer.byteLength(key);
        if (this.frames + size > 32 * 1024 * 1024) {
            this.incomplete = true;
            return;
        }
        this.frames += size;
        this.lastPage = key;
        this.add({ type: 'page', at, page });
        return true;
    }
    frame(at, image) {
        const now = stamp();
        if (typeof image !== 'string' || !Number.isFinite(at) || at > now + 1000 || at < now - 86400000 ||
            !/^data:image\/(webp|png|jpeg);base64,[a-z0-9+/=]+$/i.test(image))
            return;
        if (image === this.lastImage)
            return;
        // Reserve room for the model stream even on graphics-heavy pages.
        if (this.frames + image.length > 32 * 1024 * 1024) {
            this.incomplete = true;
            return;
        }
        this.frames += image.length;
        this.lastImage = image;
        this.add({ type: 'frame', at, image });
    }
    snapshot(finalImage) {
        const end = stamp();
        const sorted = [...this.events, { type: 'frame', at: end, image: finalImage }].sort((a, b) => a.at - b.at);
        const start = sorted[0].at;
        const events = sorted.map(e => ({ ...e, at: e.at - start }));
        const data = { format: 1, duration: events[events.length - 1].at, events, incomplete: this.incomplete };
        if (Object.keys(this.scripts).length)
            data.scripts = { ...this.scripts };
        data.playbackDuration = compactRecording(data).duration;
        return data;
    }
}
//# sourceMappingURL=recording.js.map