// Preserve the original journal. Use one clock for ink, editor, chat and DOM.
export function compactRecording(data) {
    const live = data.events.some(e => e.type === 'page');
    let elapsed = 0, last = 0;
    const events = data.events.filter(e => !live || e.type !== 'frame').map(event => {
        if (event.type !== 'agent-activity' && event.type !== 'agent-artifacts') {
            elapsed += Math.min(420, Math.max(0, event.at - last));
            last = event.at;
        }
        return { ...event, at: elapsed };
    });
    return { ...data, events, duration: elapsed + (elapsed ? 320 : 0) };
}
//# sourceMappingURL=replayClock.js.map