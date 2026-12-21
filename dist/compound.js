const hex = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
const pixels = (low, high) => (v) => /^\d{1,3}px$/.test(v) && parseInt(v) >= low && parseInt(v) <= high;
const shadow = /^(?:inset )?-?\d{1,2}px -?\d{1,2}px \d{1,2}px -?\d{1,2}px #[a-f\d]{6}(?:[a-f\d]{2})?$/i;
// A fixed output schema per gesture. Only the host picks properties and destinations.
function slotsFor(note) {
    const slots = [];
    const color = (property, hover = false) => slots.push({ property, hover, format: '#rrggbb', valid: v => v.length === 7 && hex.test(v) });
    const px = (property, low, high) => slots.push({ property, format: 'Npx', valid: pixels(low, high) });
    if (/\b(background|fill|bg)\b/.test(note))
        color('background-color');
    if (/\b(text|label|foreground|ink)\b(?![- ]size)/.test(note))
        color('color');
    if (/\b(radius|round(?:er|ed)?|corners?|pill)\b/.test(note))
        px('border-radius', 0, 999);
    if (/\b(?:font|text)[- ]size\b/.test(note))
        px('font-size', 8, 160);
    if (/\b(bold|bolder|font[- ]weight|semibold)\b/.test(note))
        slots.push({ property: 'font-weight', format: '100-900', valid: v => /^[1-9]00$/.test(v) });
    if (/\bpadding\b/.test(note))
        slots.push({ property: 'padding', format: 'Npx Npx', valid: v => v.split(' ').length <= 2 && v.split(' ').every(pixels(0, 96)) });
    if (/\bgap\b/.test(note))
        px('gap', 0, 96);
    const inset = note.match(/\b(\d{1,2}px) inset\b/)?.[1];
    if (/\b(shadow|outline|ring)\b/.test(note))
        slots.push({
            property: 'box-shadow', inset, format: inset ? 'inset outline color only #rrggbbaa' : note.includes('inset') ? 'inset 0 0 0 spread #rrggbbaa' : 'x y blur spread #rrggbbaa (unitless)',
            valid: v => shadow.test(v) && (!note.includes('inset') || v.startsWith('inset '))
        });
    if (/\bhover\b/.test(note))
        color('background-color', true);
    return slots;
}
export function planCompound(note) {
    const scope = note.match(/\. (?:only )?(?:edit|change) ([\w/-]+\.css)(?: only)?\.?$/i);
    const task = (scope ? note.slice(0, scope.index) : note).toLowerCase();
    if (!/^(please )?(make|give|set|change|add|use|turn|style|update|apply)\b/.test(task)
        || !/^[\w #,'-]+[.!]?$/.test(task)
        || /\b(not|don't|without|avoid|instead|if|only|except|remove|undo|revert|from|preview|replace|delete|move|resize|animate|transition|icon|image|link|layout|margin|width|height|gradient|all|other|every|mobile|desktop|tablet|buttons|and then)\b/.test(task)
        || /\bborder\b(?![- ]radius)/.test(task)
        || (/\boutline\b/.test(task) && !/\binset\b/.test(task)))
        return;
    const slots = slotsFor(task);
    if (slots.length < 2 || slots.length > 6 || (slots.some(s => s.hover) && !slots.some(s => !s.hover)))
        return;
    return {
        file: scope?.[1],
        patch(sheet, file, selector, target, commit) {
            const dest = [];
            for (const slot of slots) {
                const key = selector + (slot.hover ? ':hover' : '');
                const rules = sheet.nodes.filter(n => n.type === 'rule' && n.selector === key);
                if (rules.length !== 1 || rules[0].type !== 'rule')
                    return;
                const rule = rules[0];
                const matches = rule.nodes.filter((n) => n.type === 'decl' &&
                    (n.prop === slot.property || (slot.property === 'background-color' && n.prop === 'background')));
                const decl = matches[0];
                if (matches.length > 1 || decl?.important || (decl && /\b(?:var|url|calc|gradient)\(/i.test(decl.value)))
                    return;
                if (decl?.prop === 'background' && !/^(?:#[0-9a-f]{3,8}|[a-z]+)$/i.test(decl.value))
                    return;
                dest.push({ rule, decl });
            }
            const parse = (output, final) => {
                const values = output.trim().replace(/;$/, '').split(';');
                if (!final && !output.trimEnd().endsWith(';'))
                    values.pop();
                const changes = [];
                for (const [i, part] of values.entries()) {
                    const slot = slots[i];
                    let value = part.trim().replace(/\s+/g, ' ');
                    if (slot?.property === 'box-shadow') {
                        if (slot.inset && hex.test(value))
                            value = 'inset 0 0 0 ' + slot.inset + ' ' + value;
                        value = value.replace(/^inset (\d+(?:px)?) (#\w+)$/, 'inset 0 0 0 $1 $2')
                            .replace(/(^| )(-?\d+)(?= )/g, '$1$2px');
                        if (slot.inset && !value.startsWith('inset 0px 0px 0px ' + slot.inset + ' '))
                            return [];
                    }
                    if (!slot || !slot.valid(value))
                        return [];
                    changes.push({ property: slot.property, hover: slot.hover, value, before: dest[i].decl?.value });
                }
                return changes;
            };
            return {
                file,
                prompt: [
                    'Edit ' + selector + ': ' + note,
                    'Return ONLY values in this order, each terminated by ; (including last), no keys:',
                    ...slots.map((s, i) => (s.hover ? 'hover ' : '') + s.property + ' (' + (dest[i].decl?.value ?? 'unset') + ') -> ' + s.format),
                ].join('\n'),
                preview: text => parse(text, false),
                apply(text) {
                    const changes = parse(text, true);
                    if (changes.length !== slots.length)
                        return;
                    const values = changes.map(c => c.value.toLowerCase()).join(' ');
                    if (task.match(/#[\da-f]{3,8}\b|\b\d+px\b/g)?.some(v => !values.split(' ').some(w => w === v || (v.startsWith('#') && w.startsWith(v)))))
                        return;
                    changes.forEach(({ property, value }, i) => {
                        const { rule, decl } = dest[i];
                        if (decl)
                            decl.value = value;
                        else
                            rule.append({ prop: property, value });
                    });
                    return commit({ file, target, changes, ...changes[0] }, 'Updated ' + changes.length + ' styles on ' + target + ' in ' + file + '.');
                }
            };
        }
    };
}
//# sourceMappingURL=compound.js.map