// Static analysis only. Never import an application's route or return its
// implementation. Only inspect paths referenced by enabled client source.
import ts from 'typescript';
import { readFileSync, realpathSync, statSync } from 'node:fs';
import { join } from 'node:path';
const one = (xs) => xs.length === 1 ? xs[0] : undefined;
export function nodes(root, test) {
    const out = [];
    function walk(n) { if (test(n))
        out.push(n); ts.forEachChild(n, walk); }
    walk(root);
    return out;
}
function call(n, name) {
    return n && ts.isCallExpression(n) && n.expression.getText() === name ? n : undefined;
}
function apiRead(n) {
    const args = call(n, 'fetch')?.arguments;
    if (!args?.length || !ts.isStringLiteral(args[0]) || args.length > 2)
        return;
    if (args[1] && (!ts.isObjectLiteralExpression(args[1]) ||
        args[1].properties.some(p => !ts.isPropertyAssignment(p) || !['signal', 'cache'].includes(p.name.getText()))))
        return;
    const path = args[0].text;
    if (/^\/api(?:\/[a-zA-Z0-9_-]+)+$/.test(path))
        return path;
}
function chained(n, name) {
    return ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) &&
        n.expression.name.text === name ? n.expression.expression : undefined;
}
function unwrap(n) {
    while (n && (ts.isAwaitExpression(n) || ts.isParenthesizedExpression(n) || ts.isAsExpression(n)))
        n = n.expression;
    return n;
}
// Follow a direct JSON list into a useState setter. Reject other writers,
// transformations and dynamic URLs rather than matching on displayed text.
function listPath(scope, list) {
    const def = one(nodes(scope, ts.isVariableDeclaration).filter(d => ts.isArrayBindingPattern(d.name) &&
        d.name.elements[0]?.getText() === list && d.initializer && ts.isCallExpression(d.initializer) &&
        /^(React\.)?useState$/.test(d.initializer.expression.getText())));
    if (!def || !ts.isArrayBindingPattern(def.name) || def.parent.parent.parent !== scope)
        return;
    const setter = def.name.elements[1]?.getText();
    if (!setter)
        return;
    const ref = one(nodes(scope, ts.isIdentifier).filter(n => n.text === setter && n.parent.parent !== def.name));
    if (!ref || !ts.isCallExpression(ref.parent))
        return;
    const c = ref.parent;
    if (chained(c, 'then') && c.arguments[0] === ref) {
        const parsed = chained(c, 'then');
        if (!ts.isCallExpression(parsed))
            return;
        const next = parsed.arguments[0];
        if (next && ts.isArrowFunction(next) && next.parameters.length === 1 &&
            chained(next.body, 'json')?.getText() === next.parameters[0].name.getText())
            return apiRead(chained(parsed, 'then'));
    }
    if (c.expression !== ref || c.arguments.length !== 1)
        return;
    const arg = unwrap(c.arguments[0]);
    const arrow = c.parent;
    if (arg && ts.isArrowFunction(arrow) && arrow.parameters[0]?.name.getText() === arg.getText() &&
        ts.isCallExpression(arrow.parent) && chained(arrow.parent, 'then')) {
        const parsed = chained(arrow.parent, 'then');
        if (ts.isCallExpression(parsed)) {
            const next = parsed.arguments[0];
            if (next && ts.isArrowFunction(next) && chained(next.body, 'json')?.getText() === next.parameters[0]?.name.getText())
                return apiRead(chained(parsed, 'then'));
        }
    }
    function local(exp) {
        if (!exp || !ts.isIdentifier(exp))
            return exp;
        const d = one(nodes(scope, ts.isVariableDeclaration).filter(d => d.name.getText() === exp.text));
        if (d && d.end < exp.pos && ts.isVariableDeclarationList(d.parent) && d.parent.flags & ts.NodeFlags.Const)
            return unwrap(d.initializer);
    }
    const json = local(arg);
    if (json && ts.isCallExpression(json) && !json.arguments.length && ts.isPropertyAccessExpression(json.expression) &&
        json.expression.name.text === 'json')
        return apiRead(local(unwrap(json.expression.expression)));
}
export function clientLists(text) {
    const file = ts.createSourceFile('client.tsx', text, ts.ScriptTarget.Latest, true);
    const lists = [];
    for (const expr of nodes(file, ts.isPropertyAccessExpression)) {
        if (expr.name.text !== 'map' || !ts.isCallExpression(expr.parent))
            continue;
        let list = expr.expression;
        while (ts.isCallExpression(list) && ts.isPropertyAccessExpression(list.expression) &&
            ['filter', 'slice', 'toSorted', 'toReversed', 'sort', 'reverse'].includes(list.expression.name.text))
            list = list.expression.expression;
        if (!ts.isIdentifier(list))
            continue;
        const scope = ts.findAncestor(expr, ts.isBlock);
        if (!scope)
            continue;
        const path = listPath(scope, list.text);
        if (path)
            lists.push({ path, from: expr.getStart(), to: expr.end });
    }
    return lists;
}
function exported(file, name) {
    return one(file.statements.filter(ts.isFunctionDeclaration).filter(fn => fn.name?.text === name &&
        fn.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword)))?.body;
}
function input(expr, body, keys) {
    const parts = expr.getText().split('.');
    if (body && parts.shift() !== body || !body && !keys.includes(parts[0]))
        return;
    if (!parts.every(s => !['constructor', '__proto__', 'prototype'].includes(s) && /^[a-zA-Z_]\w*$/.test(s)))
        return;
    return parts;
}
function properties(n) {
    const entries = new Map();
    if (!n || !ts.isObjectLiteralExpression(n))
        return;
    for (const p of n.properties) {
        if (!ts.isPropertyAssignment(p) && !ts.isShorthandPropertyAssignment(p))
            return;
        if (!ts.isIdentifier(p.name) || entries.has(p.name.text))
            return;
        entries.set(p.name.text, ts.isPropertyAssignment(p) ? p.initializer : p.name);
    }
    return entries;
}
function orm(get, calls) {
    const write = one(calls.filter(c => /^\w+\.\w+\.update$/.test(c.expression.getText())));
    if (!write)
        return;
    const model = write.expression.getText().slice(0, -7);
    if (!one(nodes(get, ts.isCallExpression).filter(c => c.expression.getText() === model + '.findMany')))
        return;
    const options = properties(write.arguments[0]);
    const where = properties(options?.get('where')), data = properties(options?.get('data'));
    if (!where || where.size !== 2 || !data || options?.size !== 2)
        return;
    const revision = one([...where.keys()].filter(k => data.has(k)));
    if (!revision || properties(data.get(revision))?.get('increment')?.getText() !== '1')
        return;
    const key = [...where.keys()].find(k => k !== revision);
    data.delete(revision);
    return { key, revision, fields: [...data.keys()], values: [...data.values(), where.get(key), where.get(revision)] };
}
function sqlite(get, calls, action) {
    const simple = (e) => ts.isStringLiteralLike(e) ? e.text.trim().replace(/\s+/g, ' ') : '';
    const sql = one(calls.filter(c => c.arguments[0] && /^UPDATE /i.test(simple(c.arguments[0]))));
    if (!sql)
        return;
    const statement = simple(sql.arguments[0]);
    if (!action && !/ RETURNING \*;?$/i.test(statement))
        return;
    const match = /^UPDATE (\w+) SET (.+),\s*(\w+)\s*=\s*\3\s*\+\s*1 WHERE (\w+)\s*=\s*\? AND \3\s*=\s*\?(?: RETURNING \*)?;?$/i.exec(statement);
    if (!match)
        return;
    const [, table, assignments, revision, key] = match;
    const fields = assignments.split(',').map(s => /^\s*(\w+)\s*=\s*\?\s*$/.exec(s)?.[1] ?? '');
    if (fields.some(f => !f))
        return;
    function args(c) {
        const parent = c.parent;
        if (ts.isPropertyAccessExpression(parent) && (/^(get|all)$/.test(parent.name.text) || action && parent.name.text === 'run') && ts.isCallExpression(parent.parent))
            return [...parent.parent.arguments];
        return c.arguments.slice(1);
    }
    const read = one(nodes(get, ts.isCallExpression).filter(c => c.arguments[0] &&
        /^SELECT \* FROM (\w+)(?: ORDER BY [\w ,]+)?;?$/i.exec(simple(c.arguments[0]))?.[1] === table));
    if (!read || read.expression.getText() !== sql.expression.getText())
        return;
    return { key, revision, fields, values: args(sql) };
}
export function recordMutation(read, write, action = false) {
    const calls = nodes(write, ts.isCallExpression);
    const target = one([sqlite(read, calls, action), orm(read, calls)].flatMap(x => x ? [x] : []));
    if (!target)
        return;
    const { fields, key, revision, values } = target;
    if (fields.length !== 1 || [key, revision, ...fields].some(k => ['__proto__', 'prototype', 'constructor'].includes(k)) ||
        new Set([key, revision, ...fields]).size !== fields.length + 2 || values.length !== fields.length + 2)
        return;
    return target;
}
// Extract the actual columns, request fields and version predicate, not
// names guessed from the URL. Each accepted binding must be a direct read.
export function routePlan(path, text) {
    const file = ts.createSourceFile('route.ts', text, ts.ScriptTarget.Latest, true);
    const patch = exported(file, 'PATCH'), get = exported(file, 'GET');
    if (!get || !patch || !ts.isFunctionDeclaration(patch.parent))
        return;
    const request = patch.parent.parameters[0]?.name.getText();
    const json = one(nodes(patch, ts.isVariableDeclaration).filter(d => call(unwrap(d.initializer), request + '.json')));
    if (!json || json.parent.parent.parent !== patch)
        return;
    const body = ts.isIdentifier(json.name) ? json.name.text : '';
    const keys = ts.isObjectBindingPattern(json.name) ? json.name.elements.map(e => e.getText()) : [];
    const parse = (expr) => input(expr, body, keys);
    const target = recordMutation(get, patch);
    if (!target)
        return;
    const { fields, key, revision, values } = target;
    const id = parse(values[fields.length]), version = parse(values[fields.length + 1]);
    if (!id || !version || id.length !== 1 || version.length !== 1 || id[0] === version[0])
        return;
    const inputs = fields.map((f, i) => parse(values[i]));
    const envelope = inputs[0]?.length === 2 ? inputs[0][0] : undefined;
    if (inputs.some((p, i) => p?.join('.') !== (envelope ? envelope + '.' : '') + fields[i]))
        return;
    if ([id[0], version[0]].some(k => fields.includes(k) || k === envelope))
        return;
    return { path, key, revision, fields, idParam: id[0], versionParam: version[0], envelope };
}
export function recordPlans(root, text) {
    if (!text.includes('fetch') || !text.includes('useState'))
        return [];
    const plans = [];
    for (const { path, from, to } of clientLists(text).slice(0, 8)) {
        const files = [];
        for (const dir of ['app', 'src/app'])
            for (const ext of ['ts', 'js']) {
                const file = join(root, dir, path, 'route.' + ext);
                try {
                    if (realpathSync(file) !== file)
                        continue;
                    const stat = statSync(file);
                    if (stat.isFile() && stat.size <= 64000)
                        files.push(file);
                }
                catch { /* Not an App Router endpoint. */ }
            }
        const file = one(files);
        if (!file)
            continue;
        const plan = routePlan(path, readFileSync(file, 'utf8'));
        if (plan)
            plans.push({ ...plan, from, to });
    }
    return plans;
}
//# sourceMappingURL=recordPlans.js.map