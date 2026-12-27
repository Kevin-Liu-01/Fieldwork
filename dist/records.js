// The app and injected overlay have independent module graphs. Bind the
// capability to the actual list, never to a selector or serialized HTML.
const binding = Symbol.for('fieldwork.records.v1');
const scalar = (v) => typeof v === 'string' || typeof v === 'number' && Number.isFinite(v);
const own = (r, key) => Object.prototype.hasOwnProperty.call(r, key);
export function recordSource(source) {
    const { name, rows, key, version, fields, update } = source;
    const lookup = (selected) => {
        const matches = rows.filter(row => own(row, key) && String(row[key]) === selected);
        if (matches.length !== 1)
            throw Error('No unique record for this key. Check the list binding.');
        const row = matches[0];
        const id = row[key], revision = row[version];
        if (!name.trim() || !scalar(id) || !own(row, version) || !scalar(revision) || String(key) === version)
            throw Error('This record needs an ID and a revision.');
        const values = Object.create(null);
        for (const field of fields) {
            const value = row[field];
            if (field !== String(key) && field !== String(version) && own(row, field) && scalar(value) &&
                !['__proto__', 'prototype', 'constructor'].includes(field))
                values[field] = value;
        }
        return { name, key, id, version: revision, values, async commit(changes) {
                const entries = Object.entries(changes);
                if (!entries.length || entries.some(([k, v]) => !own(values, k) || !scalar(v) || typeof v !== typeof values[k]))
                    throw Error('Only editable fields can be saved.');
                const result = await update({ id, version: revision, changes: { ...changes } });
                if (!result || result[key] !== id || !scalar(result[version]) || result[version] === revision ||
                    entries.some(([k, v]) => result[k] !== v))
                    throw Error('Update not confirmed. Reload to check the saved record.');
            } };
    };
    let list = null;
    return element => {
        if (list && list[binding] === lookup)
            delete list[binding];
        list = element;
        if (list)
            list[binding] = lookup;
    };
}
export function boundList(el) {
    for (let list = el; list; list = list.parentElement) {
        const lookup = list[binding];
        if (lookup)
            return { list, lookup };
    }
}
//# sourceMappingURL=records.js.map