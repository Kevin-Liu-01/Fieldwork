import { readFileSync, realpathSync, renameSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import postcss from 'postcss';
import { planCompound } from './compound.js';
const COLOR = /^(#[\da-f]{6}|#[\da-f]{3}|red|orange|blue|green|white|black|purple|teal|pink|coral|yellow|mint|navy|gold|gray|grey|lime|turquoise|lavender|indigo|violet|peach|salmon)$/i;
const DESCRIPTIVE = /^(?:a )?(?:(?:more )?(?:soft|deep|bright|vivid|light|dark|muted|pastel|warm|cool) )?(mint|lavender|peach|[a-z]+)(?: (?:blue|green|purple|pink|orange))?$/i;
function parseColors(request) {
    const prefix = request.match(/^(?:please )?(?:change|make|set|turn) (?:(?:the|this|marked|selected|that|it) )?(?:button(?:'s)? )?(?:(background(?: color)?|text(?: color)?|color|fill) )?(?:to )?/i);
    if (!prefix)
        return;
    const values = request.slice(prefix[0].length).replace(/[.!]$/, '').split(/,? (?:and )?(?:its )?hover(?: background| color)? (?:to )?/i);
    if (values.length > 2)
        return;
    for (const value of values) {
        const name = value.match(DESCRIPTIVE)?.[1];
        if (!COLOR.test(value) && !(name && COLOR.test(name)) && !/^(?:lighter|darker)$/i.test(value))
            return;
    }
    return { ink: /^text/i.test(prefix[1] ?? ''), values };
}
// Limit the fast path to existing declarations, a unique ID or root font, and
// literal requested values. Model output is data, never a file path or raw CSS.
export function planStylePatch(root, files, note, target, hint) {
    if (typeof hint !== 'string' || !hint || typeof note !== 'string' || note.length > 220)
        return;
    const font = note.match(/^(?:please )?(?:change|switch|set) (?:the )?(?:main|site|default|page|global|body|primary) font to ["']?([a-z][a-z -]{0,48})["']?[.!]?$/i);
    const scope = note.match(/\. Only (?:edit|change) (?:the |those )?(?:two )?(?:existing )?colors(?: in ([\w/-]+\.css))?\.?$/i);
    const color = parseColors(scope ? note.slice(0, scope.index) : note);
    const size = note.match(/^(?:please )?(?:change|make|set) (?:the |this )?(?:button )?(font[- ]size|border[- ]radius|radius) (?:to )?(\d{1,3}px)[.!]?$/i);
    const compound = !font && !color && !size ? planCompound(note) : undefined;
    if (!font && !color && !size && !compound)
        return;
    if (!font && (typeof target !== 'string' || !/^#[\w-]+$/.test(target)))
        return;
    if (size && (parseInt(size[2]) > 256 || (/^font/i.test(size[1]) && parseInt(size[2]) < 6)))
        return;
    const props = font ? ['font-family'] : size ? [/font/i.test(size[1]) ? 'font-size' : 'border-radius']
        : color?.ink ? ['color'] : ['background', 'background-color'];
    const requested = font ? [font[1]] : size ? [size[2]] : color?.values ?? [];
    const candidates = [];
    for (const line of hint.slice(0, 1800).split('\n')) {
        const match = line.match(/^\/?([\w/-]+\.css) ([^{}]+) \{/);
        if (!match)
            continue;
        const [, file, selector] = match;
        if (file.split('/').some(part => !part || ['node_modules', 'dist', 'build', 'vendor'].includes(part)))
            continue;
        if (font ? ![':root', 'html'].includes(selector)
            : !(selector === target || selector.endsWith(' ' + target)) || /[,:[\]]/.test(selector))
            continue;
        if (!compound && !props.some(prop => line.includes(prop + ':')))
            continue;
        candidates.push({ file, selector });
    }
    if (candidates.length !== 1)
        return;
    const { file, selector } = candidates[0];
    if (!files.includes(file) || (scope?.[1] && scope[1] !== file) || (compound?.file && compound.file !== file))
        return;
    const path = join(realpathSync(root), file);
    if (realpathSync(path) !== path)
        return;
    const stat = statSync(path);
    if (!stat.isFile() || stat.size > 256000 || stat.nlink !== 1)
        return;
    const before = readFileSync(path, 'utf8');
    const sheet = postcss.parse(before);
    const commit = (saved, message) => {
        if (realpathSync(path) !== path || readFileSync(path, 'utf8') !== before) {
            throw new Error(file + ' changed during the edit. Review it and retry.');
        }
        const after = sheet.toString();
        if (after === before)
            return { message: 'Already set in ' + file + '.', saved };
        const temp = path + '.' + randomUUID() + '.tmp';
        writeFileSync(temp, after, { flag: 'wx', mode: stat.mode });
        try {
            renameSync(temp, path);
        }
        catch (error) {
            unlinkSync(temp);
            throw error;
        }
        if (readFileSync(path, 'utf8') !== after)
            throw new Error('Could not verify ' + file + ' after writing.');
        return { message, saved };
    };
    // Dry-run value-only streams in a disposable copy. The validated patch
    // remains the only writer; intermediate values never become page CSS.
    if (compound) {
        const plan = compound.patch(sheet, file, selector, target, commit);
        if (plan)
            plan.writing = output => {
                const changes = plan.preview?.(output);
                if (!changes?.length)
                    return;
                const clone = sheet.clone();
                for (const change of changes) {
                    const key = selector + (change.hover ? ':hover' : '');
                    clone.walkRules(key, rule => {
                        const decl = rule.nodes.find(n => n.type === 'decl' && (n.prop === change.property || n.prop === 'background' && change.property === 'background-color'));
                        if (decl?.type === 'decl')
                            decl.value = change.value;
                        else
                            rule.append({ prop: change.property, value: change.value });
                    });
                }
                const text = clone.toString();
                let suffix = 0;
                while (suffix < Math.min(text.length, before.length) && text.at(-1 - suffix) === before.at(-1 - suffix))
                    suffix++;
                return { file, text, cursor: text.length - suffix };
            };
        return plan;
    }
    const declarations = [];
    for (const [index] of requested.entries()) {
        const key = selector + (index ? ':hover' : '');
        const rules = sheet.nodes.filter(node => node.type === 'rule' && node.selector === key);
        if (rules.length !== 1 || rules[0].type !== 'rule')
            return;
        const matches = rules[0].nodes.filter(node => node.type === 'decl' && props.includes(node.prop));
        if (matches.length !== 1 || matches[0].type !== 'decl' || matches[0].important)
            return;
        const decl = matches[0];
        if (color && !/^(?:#[\da-f]{3,8}|[a-z]+)$/i.test(decl.value))
            return;
        if (font && !/^["']?[a-z][a-z -]*["']?(?:,|$)/i.test(decl.value))
            return;
        if (size && !/^\d+(?:\.\d+)?px$/i.test(decl.value))
            return;
        declarations.push(decl);
    }
    if (font && !['Arial', 'Georgia', 'Verdana', 'Times New Roman', 'Helvetica', 'Courier New'].some(f => f.toLowerCase() === font[1].toLowerCase())
        && !hint.split('Declared @font-face families: ')[1]?.split(', ').some(f => f.toLowerCase() === font[1].toLowerCase()))
        return;
    const valid = (v, i) => {
        if (color && !requested[i].startsWith('#'))
            return /^#[\da-f]{6}$/i.test(v) || (COLOR.test(v) && v.toLowerCase() === requested[i].toLowerCase() && !/^(mint|peach)$/i.test(v));
        return v.toLowerCase() === requested[i].toLowerCase();
    };
    return {
        file,
        writing(output) {
            if (!output.trim() || 'SKIP'.startsWith(output.trim()) || output.length > 180)
                return;
            const values = font ? [output.trim()] : output.trim().split(/\s+/);
            if (values.length > declarations.length)
                return;
            let text = before, cursor = 0;
            for (let i = values.length - 1; i >= 0; i--) {
                const decl = declarations[i], offset = decl.source?.start?.offset;
                if (offset === undefined)
                    return;
                const start = offset + decl.toString().indexOf(decl.value, decl.prop.length);
                if (start < offset)
                    return;
                const value = font ? '"' + values[i] + '"' : values[i];
                text = text.slice(0, start) + value + text.slice(start + decl.value.length);
                cursor = cursor ? cursor + value.length - decl.value.length : start + value.length;
            }
            return { file, text, cursor };
        },
        preview: font ? undefined : output => {
            const values = output.trim().split(/\s+/);
            const changes = [];
            for (const [i, v] of values.entries()) {
                if (!requested[i] || !valid(v, i))
                    break;
                if (i === values.length - 1 && !/\s$/.test(output) && !/^#[\da-f]{6}$/i.test(v) && !v.endsWith('px'))
                    break;
                const decl = declarations[i];
                changes.push({ property: decl.prop === 'background' ? 'background-color' : decl.prop, value: v, before: decl.value, hover: i === 1 });
            }
            return changes;
        },
        prompt: [
            'Edit: ' + note,
            'Current CSS: ' + declarations.map((d, i) => selector + (i ? ':hover' : '') + ' { ' + d.toString() + ' }').join(' '),
            'Return only ' + (font ? 'the new font name without quotes' : requested.length === 2 ? 'the two new CSS values (base hover) separated by one space' : 'the new CSS value') + '. Choose #rrggbb for descriptive colors. Preserve literal hex codes. No explanation or syntax. If ambiguous, SKIP.'
        ].join('\n'),
        apply(output) {
            const values = font ? [output.trim()] : output.trim().split(/\s+/);
            if (values.length !== requested.length || !values.every(valid))
                return;
            const changes = declarations.map((decl, i) => ({
                property: decl.prop === 'background' ? 'background-color' : decl.prop,
                value: values[i], before: decl.value, hover: i === 1
            }));
            declarations.forEach((decl, i) => {
                if (!font) {
                    decl.value = values[i];
                    return;
                }
                const fallback = decl.value.split(',').slice(1).filter(name => name.trim().replace(/["']/g, '').toLowerCase() !== values[i].toLowerCase());
                decl.value = ['"' + values[i] + '"', ...fallback].join(',');
            });
            const saved = {
                file, target: font ? 'html' : target,
                property: declarations[0].prop === 'background' ? 'background-color' : declarations[0].prop,
                value: values[0]
            };
            return commit({ ...saved, changes }, 'Updated ' + selector + ' in ' + file + ': ' + values.map(v => '`' + v + '`').join(' · hover ') + '.');
        }
    };
}
//# sourceMappingURL=stylePatch.js.map