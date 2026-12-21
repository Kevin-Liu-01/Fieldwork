function initial() {
    return {
        strokes: [], redo: [], active: undefined,
        image: '', previous: '', frameAt: 0, file: '', text: '', cursor: 0, status: 'Ready', raw: '', before: undefined,
        chat: []
    };
}
function reduce(s, e) {
    const turn = s.chat[s.chat.length - 1];
    switch (e.type) {
        case 'frame':
            if (s.image !== e.image) {
                s.previous = s.image;
                s.image = e.image;
                s.frameAt = e.at;
            }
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
        case 'agent-edit':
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
    let index = 0, state = initial();
    return (at) => {
        if (index && recording.events[index - 1].at > at) {
            index = 0;
            state = initial();
        }
        while (index < recording.events.length && recording.events[index].at <= at)
            reduce(state, recording.events[index++]);
        return { ...state, index };
    };
}
//# sourceMappingURL=replayState.js.map