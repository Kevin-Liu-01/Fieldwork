function rowFor(rows, key, id) {
    if (!Array.isArray(rows))
        return;
    const hits = rows.filter(row => row && typeof row === 'object' && Object.prototype.hasOwnProperty.call(row, key) && String(row[key]) === id);
    if (hits.length === 1)
        return hits[0];
}
function scalar(v) {
    return typeof v === 'string' || typeof v === 'number' && Number.isFinite(v);
}
// In a React development build use the keyed element's creator, not
// arbitrary application state. Don't write to fibers or mutate the array.
function current(el, plan, key) {
    const k = Object.keys(el).find(n => n.startsWith('__reactFiber$'));
    if (!k || !el.isConnected)
        return;
    let fiber = el[k];
    while (fiber && fiber.key == null)
        fiber = fiber.return;
    if (fiber?.key !== key)
        return;
    const matches = [];
    for (let h = fiber._debugOwner?.memoizedState; h; h = h.next) {
        const queue = h.queue;
        if (typeof queue?.dispatch !== 'function')
            continue;
        const row = rowFor(queue.lastRenderedState, plan.key, key);
        if (row && scalar(row[plan.revision]) && plan.fields.every(f => scalar(row[f])))
            matches.push({ row, queue });
    }
    if (matches.length === 1)
        return matches[0];
}
export function automaticEdit(el, key, plan, verify) {
    const { path, revision, fields, key: identity } = plan;
    const view = el.ownerDocument.defaultView;
    const selected = current(el, plan, key);
    if (!view || !['localhost', '127.0.0.1', '[::1]'].includes(view.location.hostname) ||
        !/^\/api(?:\/[\w-]+)+$/.test(path) || !selected)
        return { error: 'No unique local API record. Check the list and reload.' };
    const { row, queue } = selected;
    const id = row[identity], version = row[revision];
    if (!scalar(id) || !scalar(version))
        return { error: 'Missing record identity or revision.' };
    const values = Object.create(null);
    for (const f of fields)
        values[f] = row[f];
    const changed = 'Record changed. Reload to see the latest value.';
    const record = { name: path.split('/').at(-1), key: identity, id, version, values, async commit(changes) {
            const entries = Object.entries(changes);
            if (!entries.length || entries.some(([f, v]) => !fields.includes(f) || !scalar(v) || typeof v !== typeof values[f]))
                throw Error('Only editable fields can be saved.');
            const matches = (item) => item?.[identity] === id && item[revision] === version && fields.every(f => item[f] === values[f]);
            const url = new URL(path, view.location.origin);
            const opts = { mode: 'same-origin', redirect: 'error', cache: 'no-store' };
            const enabled = await verify();
            if (!enabled)
                throw Error('The API or component changed. Reload before saving.');
            const read = async () => {
                const get = await view.fetch(url, opts);
                return get.ok ? rowFor(await get.json(), identity, key) : undefined;
            };
            const fresh = await read();
            const live = current(el, plan, key);
            if (!matches(fresh) || !live || live.queue !== queue || !matches(live.row))
                throw Error(changed);
            const body = {
                [plan.idParam]: id, [plan.versionParam]: version,
                ...(plan.envelope ? { [plan.envelope]: changes } : changes)
            };
            const response = await view.fetch(url, { ...opts, method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
            if (response.status === 409 || response.status === 412)
                throw Error(changed);
            if (!response.ok)
                throw Error('The API rejected the update (' + response.status + ').');
            const result = await response.json().catch(() => null);
            const saved = await read().catch(() => undefined);
            if (!result || !saved || result[identity] !== id || saved[identity] !== id || !scalar(saved[revision]) ||
                saved[revision] === version || saved[revision] !== result[revision] ||
                entries.some(([f, v]) => saved[f] !== v || result[f] !== v))
                throw Error('Update not confirmed. Reload to check the record.');
            if (current(el, plan, key)?.queue !== queue)
                return;
            queue.dispatch(rows => {
                const item = rowFor(rows, identity, key);
                if (!matches(item))
                    return rows;
                return rows.map(r => r === item ? { ...r, ...saved } : r);
            });
        } };
    return { record, endpoint: path, save: record.commit };
}
//# sourceMappingURL=automaticEdit.js.map