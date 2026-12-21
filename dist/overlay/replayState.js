function initial() {
    return {
        strokes: [], redo: [], active: undefined,
        image: '', file: '', text: '', cursor: 0, status: 'Ready', raw: '', before: undefined,
        page: undefined, css: new Map(), markup: '', inline: '', program: '',
        preview: '', scriptPreview: '',
        chat: []
    };
}
function reduce(s, e) {
    const turn = s.chat[s.chat.length - 1];
    switch (e.type) {
        case 'page':
            s.page = e.page;
            s.css = new Map();
            s.markup = '';
            s.inline = '';
            break;
        case 'agent-styles':
            if (/^#[\w-]+$/.test(e.target))
                s.inline = e.changes.map(c => e.target + (c.hover ? ':hover' : '') + '{' + c.property + ':' + c.value + '!important}').join('\n');
            break;
        case 'frame':
            s.image = e.image;
            break;
        case 'down':
            s.status = 'Drawing';
            s.active = { color: e.color, tool: e.tool, points: [{ x: e.x, y: e.y }] };
            break;
        case 'move':
            if (s.active) {
                if (s.active.tool !== 'pen')
                    s.active.points.length = 1;
                s.active.points.push({ x: e.x, y: e.y });
            }
            break;
        case 'up':
            if (s.active)
                s.strokes.push(s.active);
            s.active = undefined;
            s.redo = [];
            break;
        case 'undo':
            if (s.strokes.length)
                s.redo.push(s.strokes.pop());
            break;
        case 'redo':
            if (s.redo.length)
                s.strokes.push(s.redo.pop());
            break;
        case 'project':
            s.strokes.forEach((stroke, i) => {
                const [x, y] = e.offsets[i] ?? [0, 0];
                stroke.anchor = { x, y, left: 0, top: 0, selector: '' };
            });
            break;
        case 'clear':
            s.strokes = [];
            s.redo = [];
            s.active = undefined;
            s.status = 'Drawing saved';
            break;
        case 'prompt':
            s.before = undefined;
            s.chat.push({ prompt: e.content, reply: '', provider: e.provider });
            s.status = 'Sent';
            s.raw = '';
            break;
        case 'agent-activity':
            s.status = e.phase;
            break;
        case 'delta':
            s.raw += e.content;
            break;
        case 'agent-chunk':
            if (turn)
                turn.reply += e.content;
            break;
        case 'agent-writing':
            s.preview = s.scriptPreview = '';
            if (e.draft) {
                s.status = 'Writing';
                s.file = e.draft.file;
                s.text = e.draft.text;
                s.cursor = e.draft.cursor;
                s.before = e.draft.before;
            }
            else if (s.before !== undefined) {
                s.text = s.before;
                s.before = undefined;
                s.cursor = Math.min(s.cursor, s.text.length);
            }
            break;
        case 'agent-append':
            s.text = s.text.slice(0, s.cursor) + e.added + s.text.slice(s.cursor);
            s.cursor += e.added.length;
            break;
        case 'source-save':
        case 'agent-edit':
            s.preview = s.scriptPreview = '';
            if (e.program !== undefined)
                s.program = e.program;
            if (e.file.endsWith('.css'))
                s.css = new Map(s.css).set(e.file, e.text);
            if (e.file.endsWith('.html'))
                s.markup = e.text;
            s.before = undefined;
            s.file = e.file;
            s.text = e.text;
            s.cursor = e.text.split('\n').slice(0, e.line).join('\n').length;
            s.status = 'Saved';
            break;
        case 'agent-done':
            if (turn)
                turn.reply = e.content || turn.reply;
            s.status = 'Done';
            break;
        case 'agent-error':
            if (turn)
                turn.reply = e.message;
            s.status = 'Error';
            break;
        case 'stopped':
            s.status = 'Stopped';
            break;
    }
}
// Advance once per event, never interpolate deltas, and rebuild on rewind.
export function playRecording(recording) {
    const first = recording.events.find(e => e.type === 'page');
    const start = () => ({ ...initial(), page: first?.type === 'page' ? first.page : undefined, program: recording.program ?? '' });
    let index = 0, state = start();
    // Only run a recorded entry revision once its actual saved bytes have
    // arrived. Never execute speculative, canceled or syntactically partial JS.
    const saved = new Map();
    let next;
    if (recording.program)
        for (let i = recording.events.length - 1; i >= 0; i--) {
            const e = recording.events[i];
            if (e.type === 'agent-edit')
                next = e;
            if (e.type === 'prompt' || e.type === 'agent-error' || e.type === 'stopped')
                next = undefined;
            if (next?.program && (e.type === 'agent-writing' || e.type === 'agent-append'))
                saved.set(i, next);
        }
    return (at) => {
        if (index && recording.events[index - 1].at > at) {
            index = 0;
            state = start();
        }
        while (index < recording.events.length && recording.events[index].at <= at) {
            const event = recording.events[index];
            reduce(state, event);
            if (state.before !== undefined && (event.type === 'agent-writing' || event.type === 'agent-append')) {
                if (state.file.endsWith('.html') && /(?:<\/[-\w]+>|<(?:img|input|hr|br)\b[^>]*>)\s*$/i.test(state.text.slice(0, state.cursor)))
                    state.preview = state.text;
                const final = saved.get(index);
                if (final?.file === state.file && (state.text.trimEnd() === final.text.trimEnd() || state.text === final.equivalentDraft))
                    state.scriptPreview = final.program;
            }
            index++;
        }
        return { ...state, index };
    };
}
//# sourceMappingURL=replayState.js.map