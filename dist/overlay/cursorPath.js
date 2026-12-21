const mix = (a, b, t) => a + (b - a) * t;
const ease = (n) => n * n * (3 - 2 * n);
// Bend long flights slightly across the direction of travel. Retargeting a
// flight starts at the last rendered position, even midway through a turn.
export function glide(from, to, progress) {
    const t = ease(Math.min(1, Math.max(0, progress)));
    const dx = to.x - from.x, dy = to.y - from.y;
    const bend = 4 * t * (1 - t) * Math.min(.14, 62 / Math.max(1, Math.hypot(dx, dy)));
    return { x: mix(from.x, to.x, t) + dy * bend, y: mix(from.y, to.y, t) - dx * bend };
}
// Work just inside the component, away from its text. Vary cadence, with
// short corrections between longer passes instead of a constant orbit.
const stops = [
    [.78, .86, 1020], [.91, .69, 760], [.84, .21, 1390], [.35, .14, 930],
    [.17, .27, 1170], [.26, .82, 920], [.58, .88, 1270], [.66, .74, 810]
];
const period = stops.reduce((n, s) => n + s[2], 0);
export function workPoint(box, time) {
    let tick = Math.max(0, time) % period;
    let i = 0;
    while (i < stops.length - 1 && tick >= stops[i][2])
        tick -= stops[i++][2];
    const a = stops[i], b = stops[(i + 1) % stops.length];
    const t = ease(tick / a[2]);
    return {
        x: box.left + box.width * (mix(a[0], b[0], t) + .015 * Math.sin(time * .008)),
        y: box.top + box.height * (mix(a[1], b[1], t) + .022 * Math.sin(time * .006))
    };
}
//# sourceMappingURL=cursorPath.js.map