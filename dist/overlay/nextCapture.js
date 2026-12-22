// Do not serialize React internals, functions, getters or potentially
// sensitive props. Unsupported boundaries keep the rendered page instead.
export function publicProps(value) {
    let remaining = 512;
    const copy = (v, depth) => {
        if (--remaining < 0 || depth > 6)
            throw Error();
        if (v === null || typeof v === 'boolean' || Number.isFinite(v))
            return v;
        if (typeof v === 'string' && v.length <= 4096)
            return v;
        if (!v || typeof v !== 'object')
            throw Error();
        const array = Array.isArray(v);
        const proto = Object.getPrototypeOf(v);
        // Plain props can originate in the responsive canvas iframe.
        if (array ? v.length > 512 : proto && Object.getPrototypeOf(proto) !== null)
            throw Error();
        const result = array ? new Array(v.length) : Object.create(null);
        for (const [key, d] of Object.entries(Object.getOwnPropertyDescriptors(v))) {
            if (!d.enumerable)
                continue;
            if (!('value' in d) || /token|secret|password|credential|authorization|cookie|api[_-]?key|^\$\$|^__proto__$/i.test(key))
                throw Error();
            result[key] = copy(d.value, depth + 1);
        }
        return result;
    };
    try {
        const text = JSON.stringify(copy(value, 0));
        if (text.length <= 16384)
            return text;
    }
    catch { /* No partial props, getters, or toJSON hooks. */ }
}
// Pair mounted host elements with their inert clones. One React instance
// can render several siblings. Never add wrappers to the actual application.
export function markComponents(body, copy, components) {
    const names = new Map();
    for (const c of components)
        names.set(c.name, names.has(c.name) ? undefined : c);
    const groups = new Map();
    const visit = (original, clone) => {
        if (original.hasAttribute('data-design-ide') || original.hasAttribute('data-fieldwork-component'))
            return;
        const key = Object.keys(original).find(k => k.startsWith('__reactFiber$'));
        let fiber = key ? original[key].return : undefined;
        let match;
        while (fiber && typeof fiber.type !== 'string') {
            const name = fiber.type?.displayName || fiber.type?.name;
            const component = name && names.get(name);
            if (component)
                match = { owner: fiber, component };
            fiber = fiber.return;
        }
        if (match) {
            const { owner, component } = match;
            const group = groups.get(owner) ?? { component, nodes: [] };
            group.nodes.push(clone);
            groups.set(owner, group);
            return;
        }
        for (let i = 0; i < original.children.length; i++)
            visit(original.children[i], clone.children[i]);
    };
    let index = 0;
    for (const el of body.children) {
        if (!el.hasAttribute('data-design-ide'))
            visit(el, copy.children[index++]);
    }
    for (const [fiber, { component, nodes }] of groups) {
        const props = publicProps(fiber.memoizedProps);
        if (!props || nodes.some((node, i) => i > 0 && node.previousElementSibling !== nodes[i - 1]))
            continue;
        const holder = copy.ownerDocument.createElement('div');
        holder.style.display = 'contents';
        holder.dataset.fieldworkComponent = component.file;
        holder.dataset.fieldworkExport = component.exportName;
        holder.dataset.fieldworkProps = props;
        nodes[0].before(holder);
        holder.append(...nodes);
    }
}
//# sourceMappingURL=nextCapture.js.map