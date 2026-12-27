import ts from 'typescript';
import { join, dirname } from 'node:path';
import { readFileSync, realpathSync, statSync } from 'node:fs';
import { nodes, recordMutation } from './recordPlans.js';
const one = (xs) => xs.length === 1 ? xs[0] : undefined;
function moduleAt(base) {
    const file = one(['tsx', 'ts', 'jsx', 'js'].map(ext => base + '.' + ext).filter(file => {
        try {
            return realpathSync(file) === file && statSync(file).isFile() && statSync(file).size <= 64000;
        }
        catch {
            return false;
        }
    }));
    if (file)
        return ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
}
function server(n) {
    const first = n.statements[0];
    return first && ts.isExpressionStatement(first) && ts.isStringLiteral(first.expression) && first.expression.text === 'use server';
}
function findAction(page, name) {
    let file = page;
    for (const s of page.statements) {
        if (!ts.isImportDeclaration(s) || !ts.isStringLiteral(s.moduleSpecifier))
            continue;
        const bindings = s.importClause?.namedBindings;
        if (!bindings || !ts.isNamedImports(bindings) || !bindings.elements.some(e => !e.propertyName && e.name.text === name))
            continue;
        if (!/^\.\/[\w-]+(?:\/[\w-]+)*$/.test(s.moduleSpecifier.text))
            return;
        const imported = moduleAt(join(dirname(page.fileName), s.moduleSpecifier.text));
        if (!imported)
            return;
        file = imported;
    }
    const fn = one(nodes(file, ts.isFunctionDeclaration).filter(f => f.name?.text === name));
    if (!fn?.body || !fn.modifiers?.some(m => m.kind === ts.SyntaxKind.AsyncKeyword) ||
        !(server(fn.body) || server(file)) || fn.parameters.length !== 1)
        return;
    return fn;
}
function inputName(expr, action, depth = 0) {
    if (depth > 3)
        return;
    if (ts.isIdentifier(expr)) {
        const d = one(nodes(action.body, ts.isVariableDeclaration).filter(n => n.name.getText() === expr.text));
        if (d?.initializer && d.parent.parent.parent === action.body && d.parent.flags & ts.NodeFlags.Const)
            return inputName(d.initializer, action, depth + 1);
    }
    if (!ts.isCallExpression(expr) || expr.arguments.length !== 1)
        return;
    const arg = expr.arguments[0], callee = expr.expression.getText();
    if (['Number', 'String'].includes(callee))
        return inputName(arg, action, depth + 1);
    if (callee === action.parameters[0].name.getText() + '.get' && ts.isStringLiteral(arg) && /^[\w-]+$/.test(arg.text))
        return arg.text;
}
function attr(n, name) {
    const props = n.attributes.properties;
    if (props.some(ts.isJsxSpreadAttribute))
        return;
    const value = one(props.filter(ts.isJsxAttribute).filter(p => p.name.getText() === name))?.initializer;
    if (!value)
        return;
    if (name === 'type' || name === 'name')
        return ts.isStringLiteral(value) ? value.text : undefined;
    return ts.isJsxExpression(value) ? value.expression?.getText() : undefined;
}
function planFor(page, form) {
    const name = attr(form.openingElement, 'action');
    if (!name || !/^[\w$]+$/.test(name))
        return;
    const action = findAction(page, name);
    const map = ts.findAncestor(form, ts.isArrowFunction);
    if (!action?.body || !map || !ts.isCallExpression(map.parent) ||
        !ts.isPropertyAccessExpression(map.parent.expression) || map.parent.expression.name.text !== 'map')
        return;
    const root = ts.isParenthesizedExpression(map.body) ? map.body.expression : map.body;
    if (!ts.isJsxElement(root) || nodes(root, ts.isJsxElement).filter(n => n.openingElement.tagName.getText() === 'form').length !== 1)
        return;
    const row = map.parameters[0]?.name.getText();
    if (!row || !/^[\w$]+$/.test(row))
        return;
    let list = map.parent.expression.expression;
    while (ts.isCallExpression(list) && ts.isPropertyAccessExpression(list.expression) &&
        ['filter', 'slice', 'reverse', 'sort', 'toSorted', 'toReversed'].includes(list.expression.name.text))
        list = list.expression.expression;
    if (!ts.isIdentifier(list))
        return;
    const scope = ts.findAncestor(map, ts.isBlock);
    if (!scope)
        return;
    const query = one(nodes(scope, ts.isVariableDeclaration).filter(d => d.name.getText() === list.getText() && d.parent.parent.parent === scope));
    if (!query?.initializer || !(query.parent.flags & ts.NodeFlags.Const))
        return;
    const target = recordMutation(query.initializer, action.body, true);
    if (!target || attr(root.openingElement, 'key') !== row + '.' + target.key)
        return;
    const [field] = target.fields;
    const [editInput, idInput, versionInput] = target.values.map(v => inputName(v, action));
    if (!editInput || !idInput || !versionInput || new Set([editInput, idInput, versionInput]).size !== 3)
        return;
    const inputs = nodes(form, ts.isJsxSelfClosingElement).filter(n => n.tagName.getText() === 'input');
    function match(name, column, hidden = false) {
        const el = one(inputs.filter(n => attr(n, 'name') === name));
        if (!el)
            return false;
        return hidden ? attr(el, 'type') === 'hidden' && attr(el, 'value') === row + '.' + column :
            ['text', 'number', undefined].includes(attr(el, 'type')) && attr(el, 'defaultValue') === row + '.' + column;
    }
    if (inputs.length !== 3 || !match(idInput, target.key, true) || !match(versionInput, target.revision, true) || !match(editInput, field))
        return;
    const label = one(nodes(root, ts.isJsxElement).filter(n => n.children.length === 1 &&
        ts.isJsxExpression(n.children[0]) && n.children[0].expression?.getText() === row + '.' + field));
    if (!label)
        return;
    const card = root.openingElement.tagName.getText(), tag = label.openingElement.tagName.getText();
    if (![card, tag].every(t => /^[a-z][a-z0-9-]*$/.test(t)))
        return;
    return { name, list: list.text, card, tag, field, editInput, idInput, versionInput };
}
export function actionPlans(root, path) {
    if (typeof path !== 'string' || path.length > 300 || !/^\/(?:[\w-]+\/)*[\w-]*$/.test(path))
        return [];
    const base = realpathSync(root);
    const page = one(['app', 'src/app'].flatMap(dir => {
        const file = moduleAt(join(base, dir, path, 'page'));
        return file ? [file] : [];
    }));
    if (!page || /^[\s]*['"]use client['"]/.test(page.text))
        return [];
    return nodes(page, ts.isJsxElement).filter(n => n.openingElement.tagName.getText() === 'form').slice(0, 8)
        .flatMap(form => { const plan = planFor(page, form); return plan ? [plan] : []; });
}
//# sourceMappingURL=actionPlans.js.map