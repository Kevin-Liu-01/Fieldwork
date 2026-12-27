import { tsxLanguage, typescriptLanguage } from '@codemirror/lang-javascript';
import JSON5 from 'json5';
export function instanceKey(el, list) {
    const k = Object.keys(el).find(k => k.startsWith('__reactFiber$'));
    let fiber = k ? el[k] : undefined;
    while (fiber) {
        if (fiber.key != null) {
            if (list && fiber.return?.stateNode !== list)
                return;
            return String(fiber.key);
        }
        fiber = fiber.return;
    }
}
const read = (m, n) => n ? m.text.slice(n.from, n.to) : '';
const name = (m, n) => n.name === 'String' ? JSON5.parse(read(m, n)) : read(m, n);
const only = (values) => values.length === 1 ? values[0] : undefined;
function member(m, node) {
    if (!node)
        return;
    const text = read(m, node);
    if (/^[a-zA-Z_$][\w$]*(?:\s*\??\.\s*[\w$]+)*$/.test(text))
        return text.split(/\s*\??\.\s*/);
}
function binding(m, pat, path) {
    if (pat?.name === 'VariableDefinition' && read(m, pat) === path[0])
        return path.slice(1);
    for (const p of pat?.getChildren('PatternProperty') ?? []) {
        if (read(m, p.getChild('VariableDefinition')) === path[0])
            return [read(m, p.getChild('PropertyName')) || path[0], ...path.slice(1)];
    }
}
const param = (fn) => fn.getChild('ParamList')?.getChild('ObjectPattern') ?? fn.getChild('ParamList')?.getChild('VariableDefinition');
const init = (n) => n.getChild('Equals')?.nextSibling;
const pattern = (n) => n.getChild('ObjectPattern') ?? n.getChild('VariableDefinition');
function unwrap(n) {
    while (n.name === 'BinaryExpression' && (n.getChild('as') || n.getChild('satisfies')))
        n = n.firstChild;
    return n;
}
function property(m, node, key) {
    const props = node.getChildren('Property');
    if (props.some(p => !['PropertyDefinition', 'String'].includes(p.firstChild?.name ?? '')))
        return;
    return only(props.filter(p => name(m, p.firstChild) === key))?.getChild(':')?.nextSibling;
}
function field(m, node, path) {
    for (const key of path) {
        const next = property(m, node, key);
        if (!next)
            return;
        node = next;
    }
    return node;
}
function imported(mods, m, id) {
    for (const imp of m.root.getChildren('ImportDeclaration')) {
        const spec = JSON5.parse(read(m, imp.getChild('String')));
        if (!spec.startsWith('.'))
            continue;
        const base = new URL(spec, 'https://local/' + m.file).pathname.slice(1);
        const mod = only(mods.filter(other => other.file === base ||
            other.file.replace(/(?:\/index)?\.[jt]sx?$/, '') === base));
        if (!mod)
            continue;
        if (read(m, imp.getChild('VariableDefinition')) === id)
            return { mod, exported: 'default' };
        const local = imp.getChild('ImportGroup')?.getChildren('VariableDefinition').find(v => read(m, v) === id);
        if (local)
            return { mod, exported: local.prevSibling?.name === 'as' ? read(m, local.prevSibling.prevSibling) : id };
    }
}
function nearest(node, test) {
    for (let n = node; n; n = n.parent)
        if (test(n))
            return n;
}
function mapCall(fn) {
    const call = fn.parent?.parent;
    if (call?.name === 'CallExpression' && call.firstChild?.name === 'MemberExpression')
        return call.firstChild;
}
function arraySource(m, method) {
    if (read(m, method.lastChild) !== 'map')
        return;
    let n = method.firstChild;
    while (n?.name === 'CallExpression' && n.firstChild?.name === 'MemberExpression' &&
        ['filter', 'slice', 'reverse', 'sort', 'toSorted', 'toReversed'].includes(read(m, n.firstChild.lastChild)))
        n = n.firstChild.firstChild;
    return n;
}
function keyFor(m, fn) {
    const root = fn.getChild('JSXElement') ?? fn.getChild('Block')?.getChild('ReturnStatement')?.getChild('JSXElement') ??
        fn.getChild('ParenthesizedExpression')?.getChild('JSXElement');
    const tag = root?.firstChild;
    const key = tag?.getChildren('JSXAttribute').find(a => read(m, a.firstChild) === 'key');
    const path = member(m, key?.getChild('JSXEscape')?.firstChild?.nextSibling);
    return path && binding(m, param(fn), path);
}
function scalar(m, node) {
    if (node.name === 'String' || node.name === 'Number')
        return JSON5.parse(read(m, node));
}
// Walk lexical definitions and explicit prop edges, not matching strings in
// arbitrary files. Never evaluate the project or serialize React props.
export function traceValues(files, host, key, remote, plans) {
    const mods = [];
    for (const [file, text] of files) {
        if (!/\.[jt]sx?$/.test(file))
            continue;
        const language = file.endsWith('x') ? tsxLanguage : typescriptLanguage;
        mods.push({ file, text, root: language.parser.parse(text).topNode });
    }
    const start = mods.find(m => m.file === host.file);
    if (!start)
        return;
    const element = nearest(start.root.resolveInner(host.from, 1), n => n.name === 'JSXElement' && n.from === host.from);
    if (!element)
        return;
    const seen = new Set();
    function resolve(m, at, path, depth = 0) {
        if (depth > 12 || !path.length || seen.size > 128)
            return;
        const request = m.file + ':' + at.from + ':' + path.join('.');
        if (seen.has(request))
            return;
        seen.add(request);
        for (let scope = at; scope; scope = scope.parent) {
            if (scope.name === 'Script' || scope.name === 'Block') {
                const vars = [...scope.getChildren('VariableDeclaration'),
                    ...scope.getChildren('ExportDeclaration').flatMap(e => e.getChildren('VariableDeclaration'))];
                const variable = vars.find(v => binding(m, pattern(v), path));
                if (variable) {
                    const rest = binding(m, pattern(variable), path);
                    const exp = init(variable);
                    if (!exp || !variable.getChild('const'))
                        return;
                    const alias = member(m, exp);
                    if (alias)
                        return resolve(m, variable, [...alias, ...rest], depth + 1);
                    const record = unwrap(exp);
                    const node = field(m, record, rest);
                    if (node)
                        return { mod: m, node, record, path: path.join('.') };
                    return;
                }
            }
            if (!['FunctionDeclaration', 'ArrowFunction', 'FunctionExpression'].includes(scope.name))
                continue;
            const rest = binding(m, param(scope), path);
            if (!rest)
                continue;
            const method = mapCall(scope);
            if (method) {
                const list = arraySource(m, method);
                const source = member(m, list);
                const id = keyFor(m, scope);
                if (!source || key === undefined || !id?.length || id.join('.') === rest.join('.'))
                    return;
                if (remote) {
                    if (String(remote.id) === key && id.length === 1 && id[0] === remote.key && rest.length === 1)
                        return { instance: true, field: rest[0] };
                    return;
                }
                const api = plans?.get(m.file)?.find(p => p.from === method.from && p.to === method.to);
                if (api && id.length === 1 && id[0] === api.key && rest.length === 1)
                    return { instance: true, field: rest[0], api };
                const array = resolve(m, scope, source, depth + 1);
                if (!array || !('node' in array) || array.node.name !== 'ArrayExpression' || array.node.getChild('Spread'))
                    return;
                const rows = array.node.getChildren('ObjectExpression');
                const ids = rows.map(row => field(array.mod, row, id)).map(n => n && scalar(array.mod, n));
                if (ids.some(value => value == null))
                    return;
                const record = only(rows.filter((_, i) => String(ids[i]) === key));
                const node = record && field(array.mod, record, rest);
                if (node && record)
                    return { mod: array.mod, record, node, instance: true, path: source.join('.') + '[' + key + '].' + rest.join('.') };
                return;
            }
            const declaration = scope.name === 'FunctionDeclaration' ? scope : scope.parent;
            const component = read(m, declaration?.getChild('VariableDefinition'));
            if (!component || !rest.length)
                return;
            const exported = declaration?.parent?.name === 'ExportDeclaration' && declaration.parent.getChild('default') ? 'default' : component;
            const calls = [];
            let usages = 0;
            for (const caller of mods) {
                caller.root.toTree().iterate({ enter(n) {
                        if (!['JSXSelfClosingTag', 'JSXOpenTag'].includes(n.name))
                            return;
                        const tag = n.node;
                        const id = read(caller, tag.getChild('JSXIdentifier'));
                        if (!id)
                            return;
                        if (caller === m) {
                            if (id !== component)
                                return;
                        }
                        else {
                            const link = imported(mods, caller, id);
                            if (link?.mod !== m || link.exported !== exported)
                                return;
                        }
                        const attributes = tag.getChildren('JSXAttribute');
                        const explicitKey = attributes.find(a => read(caller, a.firstChild) === 'key')?.getChild('JSXAttributeValue');
                        if (explicitKey && read(caller, explicitKey).slice(1, -1) !== key)
                            return;
                        usages++;
                        const attr = attributes.find(a => read(caller, a.firstChild) === rest[0]);
                        const spreads = tag.getChildren('JSXSpreadAttribute');
                        if (spreads.length && (spreads.length !== 1 || attr && attr.from < spreads[0].from))
                            return;
                        const literal = attr?.getChild('JSXAttributeValue');
                        if (literal && rest.length === 1) {
                            calls.push({ mod: caller, node: literal, record: tag, instance: !!explicitKey, path: id + '.' + rest[0] });
                            return;
                        }
                        const exp = attr ? attr.getChild('JSXEscape')?.firstChild?.nextSibling : spreads[0]?.getChild('Spread')?.nextSibling;
                        const argument = member(caller, exp);
                        if (!argument)
                            return;
                        const result = resolve(caller, tag, [...argument, ...rest.slice(attr ? 1 : 0)], depth + 1);
                        if (result)
                            calls.push(result);
                    } });
            }
            return usages === 1 ? only(calls) : undefined;
        }
        const link = imported(mods, m, path[0]);
        if (!link)
            return;
        const { mod, exported } = link;
        if (exported === 'default') {
            const exp = mod.root.getChildren('ExportDeclaration').find(e => e.getChild('default'));
            const value = exp?.getChild('default')?.nextSibling;
            if (!value)
                return;
            if (value.name === 'ArrayExpression')
                return { mod, node: value, record: value, path: path[0] };
            const ref = member(mod, value);
            if (ref)
                return resolve(mod, mod.root, [...ref, ...path.slice(1)], depth + 1);
            return;
        }
        return resolve(mod, mod.root, [exported, ...path.slice(1)], depth + 1);
    }
    const trace = (expression) => {
        seen.clear();
        if (!/^[\w$]+(?:\s*\??\.\s*[\w$]+)*$/.test(expression))
            return;
        const result = resolve(start, element, expression.split(/\s*\??\.\s*/));
        if (key !== undefined && !result?.instance)
            return;
        return result;
    };
    const endpoints = new Set();
    if (plans?.size && key !== undefined) {
        const fragment = read(start, element);
        element.toTree().iterate({ enter(n) {
                if (n.name !== 'JSXEscape')
                    return;
                const result = trace(fragment.slice(n.from + 1, n.to - 1).trim());
                if (result && 'api' in result && result.api)
                    endpoints.add(result.api);
            } });
    }
    return Object.assign(trace, { api: only([...endpoints]) });
}
function numeric(after) {
    if (!/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(after) || !Number.isFinite(Number(after)))
        throw Error('This field needs a number.');
    return Number(after);
}
export function patchRecord(trace, record, changes) {
    const patch = Object.create(null);
    for (const { expression, before, after } of changes) {
        const result = trace?.(expression);
        if (!result || !('field' in result))
            throw Error('No direct field for this expression. Check the list key and props.');
        if (result.api !== trace?.api)
            throw Error('Edit one list at a time.');
        const { field } = result;
        const value = record.values[field];
        if (value === undefined)
            throw Error(field + ' is not editable in ' + record.name + '.');
        if (String(value) !== before)
            throw Error('This record changed. Reload before editing.');
        const next = typeof value === 'number' ? numeric(after) : after;
        if (field in patch && patch[field] !== next)
            throw Error('Two edits conflict on the same field.');
        patch[field] = next;
    }
    return patch;
}
export function patchValues(trace, changes) {
    let source;
    const fields = new Map();
    for (const { expression, before, after } of changes) {
        const value = trace?.(expression);
        if (!value || !('node' in value))
            throw Error('This content is computed. No unique writable value found.');
        const { mod, node, record, path } = value;
        if (source && (source.file !== mod.file || source.from !== record.from))
            throw Error('Edit one record at a time.');
        const raw = read(mod, node);
        const original = node.name === 'JSXAttributeValue' ? raw.slice(1, -1) : scalar(mod, node);
        if (original === undefined || String(original) !== before)
            throw Error('The computed value does not match a local literal.');
        let insert;
        if (typeof original === 'number') {
            numeric(after);
            insert = after;
        }
        else if (node.name === 'JSXAttributeValue') {
            insert = '"' + after.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;') + '"';
        }
        else {
            const str = JSON.stringify(after);
            insert = raw[0] === "'" ? "'" + str.slice(1, -1).replace(/'/g, "\\'") + "'" : str;
        }
        source = { file: mod.file, before: mod.text, from: record.from, to: record.to };
        const existing = fields.get(node.from);
        if (existing && existing.insert !== insert)
            throw Error('Two edits conflict on the same field.');
        fields.set(node.from, { to: node.to, insert, path });
    }
    if (!source)
        return;
    const { before, from, to } = source;
    let code = before.slice(from, to);
    for (const [pos, change] of [...fields].sort(([a], [b]) => b - a)) {
        code = code.slice(0, pos - from) + change.insert + code.slice(change.to - from);
    }
    return { source, code, label: [...fields.values()].map(f => f.path).join(', ') };
}
//# sourceMappingURL=valueTrace.js.map