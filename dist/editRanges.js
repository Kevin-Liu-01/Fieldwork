import { diffLines } from 'diff';
// Patch coordinates address the original input. The editor displays the new
// revision, so locate all changed hunks relative to the *previous* save.
export function editRanges(before, after) {
    if (before === after)
        return [];
    const parts = diffLines(before, after, { maxEditLength: 2048, timeout: 16 });
    const ranges = [];
    let row = 1;
    const last = after.split('\n').length;
    if (!parts) {
        const a = before.split('\n'), b = after.split('\n');
        while (row <= Math.min(a.length, b.length) && a[row - 1] === b[row - 1])
            row++;
        return [{ from: Math.min(last, row), to: Math.min(last, row) }];
    }
    for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (part.removed) {
            if (!parts[i + 1]?.added)
                ranges.push({ from: Math.min(last, row), to: Math.min(last, row), removed: part.count });
            continue;
        }
        if (part.added)
            ranges.push({ from: row, to: row + part.count - 1 });
        row += part.count;
    }
    return ranges;
}
//# sourceMappingURL=editRanges.js.map