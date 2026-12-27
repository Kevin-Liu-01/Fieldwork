const one = (xs) => xs.length === 1 ? xs[0] : undefined;
function cards(page, plan) {
    return [...page.querySelectorAll(plan.card)].flatMap(card => {
        const label = one([...card.querySelectorAll(plan.tag)]);
        const form = card.localName === 'form' ? card : one([...card.querySelectorAll('form')]);
        if (!form || !label || label.childElementCount || label.closest('[data-design-ide]'))
            return [];
        if (form.querySelector('select,textarea,button[name],[formaction]'))
            return [];
        const inputs = [...form.querySelectorAll('input')];
        const find = (name) => one(inputs.filter(i => i.name === name && !i.disabled && i.form === form));
        const id = find(plan.idInput), revision = find(plan.versionInput), edit = find(plan.editInput);
        if (!id?.value || !revision?.value || id.type !== 'hidden' || revision.type !== 'hidden' ||
            !edit || !['text', 'number'].includes(edit.type) || edit.readOnly)
            return [];
        if (inputs.some(i => i !== id && i !== revision && i !== edit && !(i.type === 'hidden' && i.name.startsWith('$ACTION_'))))
            return [];
        return [{ form, label, edit, id: id.value, revision: revision.value }];
    });
}
export function actionSource(el, plans, verify) {
    const doc = el.ownerDocument, view = doc.defaultView;
    if (!view || !['localhost', '127.0.0.1', '[::1]'].includes(view.location.hostname))
        return;
    const plan = one(plans.filter(p => p.tag === el.localName && el.closest(p.card)));
    if (!plan)
        return;
    const rows = cards(doc, plan);
    const selected = one(rows.filter(c => c.label === el));
    if (!selected || rows.filter(c => c.id === selected.id).length !== 1)
        return;
    const { id, revision, form, edit } = selected;
    const original = edit.defaultValue;
    if (original !== el.textContent)
        return;
    const url = view.location.href;
    // React attaches the action already bound to this hydrated form. Use
    // that callable; never construct a Next request or replay a form token.
    const action = () => {
        const prop = Object.keys(form).find(k => k.startsWith('__reactProps$'));
        return prop && form[prop].action;
    };
    const submit = action();
    if (typeof submit !== 'function' || submit.name !== plan.name)
        return;
    const read = async () => {
        const response = await view.fetch(url, { mode: 'same-origin', redirect: 'error', cache: 'no-store' });
        if (!response.ok)
            throw Error('Could not verify the server-rendered record.');
        const parsed = new DOMParser().parseFromString(await response.text(), 'text/html');
        return one(cards(parsed, plan).filter(row => row.id === id));
    };
    const save = async (changes) => {
        const next = changes[plan.field];
        if (typeof next !== 'string' || Object.keys(changes).length !== 1)
            throw Error('Edit only ' + plan.field + '.');
        const input = edit.cloneNode();
        input.value = next;
        if (input.value !== next || !input.checkValidity())
            throw Error('Check the value for ' + plan.field + '.');
        if (view.location.href !== url || !await verify())
            throw Error('The page or action changed. Reload before saving.');
        const before = await read();
        const live = one(cards(doc, plan).filter(row => row.id === id));
        if (!el.isConnected || live?.label !== el || live.form !== form || live.revision !== revision ||
            action() !== submit || live.edit.value !== original || before?.revision !== revision ||
            before.edit.value !== original || before.label.textContent !== original || view.location.href !== url)
            throw Error('Record changed. Reload before saving.');
        const data = new FormData();
        data.set(plan.idInput, id);
        data.set(plan.versionInput, revision);
        data.set(plan.editInput, next);
        try {
            await submit(data);
        }
        catch {
            throw Error('Server Action failed. Reload to check the record.');
        }
        const after = await read();
        if (!after || after.label.textContent !== next || after.edit.value !== next || after.revision === revision)
            throw Error('Server Action not confirmed. Reload to check the record.');
    };
    return { file: 'Server Action', before: '', from: 0, to: 0, binding: {
            action: plan.name, field: plan.field, save,
            record: { name: plan.list, key: plan.idInput, id, version: revision, values: { [plan.field]: original }, commit: save }
        } };
}
//# sourceMappingURL=actionSource.js.map