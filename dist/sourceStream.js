import { readFileSync, realpathSync, renameSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { transformSync } from 'esbuild';
import { parse, parseFragment } from 'parse5';
import postcss from 'postcss';
const loaders = ['html', 'css', 'js', 'jsx', 'ts', 'tsx'];
function check(source, loader) {
    if (loader === 'css') {
        postcss.parse(source);
        return;
    }
    if (loader !== 'html') {
        transformSync(source, { loader, logLevel: 'silent' });
        return;
    }
    for (const tag of ['style', 'script', 'head', 'body', 'main']) {
        if ((source.match(new RegExp('<' + tag + '(?:\\s|>)', 'gi'))?.length ?? 0) !== (source.match(new RegExp('</' + tag + '\\s*>', 'gi'))?.length ?? 0))
            throw Error('Unbalanced ' + tag);
    }
    const document = parse(source, { sourceCodeLocationInfo: true, onParseError: error => {
            if (error.code !== 'missing-doctype')
                throw Error(error.code);
        } });
    const visit = (node) => {
        if ('tagName' in node) {
            const loc = node.sourceCodeLocation;
            if (node.tagName === 'body' && !loc?.startTag)
                throw Error('Unexpected content outside the body');
            if (loc?.startTag && !loc.endTag && !/^(html|head|body|p|li|option|dt|dd|tr|th|td|tbody|thead|area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/.test(node.tagName)
                && node.namespaceURI === 'http://www.w3.org/1999/xhtml')
                throw Error('Unclosed ' + node.tagName);
            if (loc?.startTag && loc.endTag && (node.tagName === 'style' || node.tagName === 'script')) {
                const type = node.attrs.find(a => a.name === 'type')?.value;
                if (!type || ['module', 'text/javascript', 'text/css'].includes(type))
                    check(source.slice(loc.startTag.endOffset, loc.endTag.startOffset), node.tagName === 'style' ? 'css' : 'js');
            }
        }
        if ('childNodes' in node)
            node.childNodes.forEach(visit);
    };
    visit(document);
}
// A complete child is usable before its enclosing section has finished
// streaming. Close only layout containers, never incomplete code or controls.
function containerEnd(chunk) {
    const fragment = parseFragment(chunk, { sourceCodeLocationInfo: true });
    let node = fragment.childNodes.at(-1);
    let suffix = '';
    while (node && 'tagName' in node && !node.sourceCodeLocation?.endTag &&
        /^(section|article|aside|nav|div|form|fieldset|header|footer|ul|ol)$/.test(node.tagName)) {
        suffix = '\n</' + node.tagName + '>' + suffix;
        node = node.childNodes.at(-1);
    }
    if (node && 'tagName' in node && (node.sourceCodeLocation?.endTag || node.tagName === 'input'))
        return suffix;
}
export function isClientSource(file) {
    return /^(?:[\w-]+\/)*[\w-]+\.(?:html|css|[jt]sx?)$/.test(file) &&
        !/(^|\/)(?:node_modules|dist|vendor|build|public|server|api)\//.test(file);
}
// Only infer a breakpoint for an explicitly limited styling request, never
// just because the designer happens to be looking at a phone-sized canvas.
function mobileScope(request, css, width) {
    const limit = request.match(/\b(?:max-width\s*:?|up to|at most|≤)\s*(\d{3,4})\s*px\b/i);
    if (!/\b(?:mobile|phone)\b/i.test(request) ||
        !/\b(?:layout|css|styles?|styling|spacing|colors?|typography|font|padding|margin|grid|redesign|restyle)\b/i.test(request) ||
        /\b(?:functionality|behavior changes|javascript|logic|on\s*click)\b/i.test(request))
        return;
    if (limit)
        return Number(limit[1]);
    if (!/\bonly\b|\bjust\b|desktop\s+(?:unchanged|stays? the same)/i.test(request) || !width)
        return;
    const points = [];
    postcss.parse(css).walkAtRules('media', rule => {
        const match = rule.params.match(/^\(\s*max-width\s*:\s*(\d+)px\s*\)$/i);
        if (match && +match[1] >= width)
            points.push(+match[1]);
    });
    return points.sort((a, b) => a - b)[0];
}
function openSource(root, file) {
    if (!isClientSource(file))
        throw Error('Not a frontend source file');
    const path = join(realpathSync(root), file);
    const read = () => {
        if (realpathSync(path) !== path)
            throw Error('Cannot edit redirected paths');
        const stat = statSync(path);
        if (!stat.isFile() || stat.nlink !== 1 || stat.size > 64000)
            throw Error('Unsupported file');
        return { text: readFileSync(path, 'utf8'), mode: stat.mode };
    };
    let { text, mode } = read();
    const loader = file.split('.').pop();
    const original = text.split('\n');
    let insertionHint = '';
    if (loader === 'html') {
        const doc = parse(text, { sourceCodeLocationInfo: true });
        const html = doc.childNodes.find(n => 'tagName' in n && n.tagName === 'html');
        if (html && 'childNodes' in html && !html.childNodes.some(n => 'tagName' in n && n.tagName === 'body' && n.sourceCodeLocation?.startTag))
            throw Error('HTML requires an explicit body');
        // Count once, here, rather than asking the model to infer the last
        // safe insertion point from a long file (especially closing tags).
        const close = original.findIndex(line => /^\s*<\/main>\s*$/i.test(line));
        if (close > 0)
            insertionHint = ' (append inside main AFTER line ' + close + ')';
    }
    const edits = new Map();
    // A dependency group can touch several original lines in the same file.
    // Until its closing marker arrives none of those changes is visible on disk.
    let staged;
    const pending = [];
    let anchor = 0;
    const scopedRules = [];
    return { file, original, insertionHint, commit(start, end, insert, code, grouped = false, maxWidth) {
            if (loader === 'html' && insert && /^\s*<\/style>\s*$/i.test(original[start - 1]) && /^\s*[^<>]+\{/.test(code)) {
                start--;
                end--;
            }
            if (loader === 'html' && insert && !pending.length && /^\s*[.#:@\w-][^<>]*\{[^<>]*\}/.test(code)) {
                const prefix = original.slice(0, start).join('\n').toLowerCase();
                if (!['style', 'script'].some(tag => prefix.lastIndexOf('<' + tag) > prefix.lastIndexOf('</' + tag + '>')))
                    return false;
            }
            if (pending.length && (anchor !== start || !insert))
                return false;
            const chunk = [...pending, code].join('\n');
            const next = new Map(staged ?? edits);
            if (maxWidth) {
                // A model can miscount lines or point at a global selector. Only append
                // complete selector rules; the editor owns the wrapper and its location.
                if (loader !== 'css' || grouped)
                    return false;
                let rule;
                try {
                    rule = postcss.parse(code);
                }
                catch {
                    return false;
                }
                if (!rule.nodes.length || !rule.nodes.every(n => n.type === 'rule' && n.nodes.length &&
                    n.nodes.every(child => child.type === 'decl')))
                    return false;
                scopedRules.push('  ' + code.trim());
                next.set(original.length, [original.at(-1), '@media (max-width:' + maxWidth + 'px) {', ...scopedRules, '}', '']);
            }
            else if (start < 1 || end > original.length || end < start || (insert && end !== start))
                return false;
            else
                for (let i = start; i <= end; i++) {
                    if (!insert && next.has(i))
                        return false;
                    next.set(i, insert ? [...next.get(i) ?? [original[i - 1]], chunk] : i === start ? [chunk] : []);
                }
            if (grouped) {
                staged = next;
                return 'pending';
            }
            const render = () => original.flatMap((line, i) => next.get(i + 1) ?? [line]).join('\n');
            let after = render();
            if (after.length > 64000)
                return false;
            try {
                check(after, loader);
                pending.length = 0;
            }
            catch {
                if (maxWidth || staged || !insert || chunk.length > 12000)
                    return false;
                pending.push(code);
                anchor = start;
                const endTags = loader === 'html' && containerEnd(chunk);
                if (!endTags)
                    return 'pending';
                const lines = next.get(start);
                lines[lines.length - 1] += endTags;
                after = render();
                if (after.length > 64000)
                    return false;
                try {
                    check(after, loader);
                }
                catch {
                    return 'pending';
                }
            }
            if (read().text !== text)
                throw Error(file + ' changed during the edit. Review it before retrying.');
            if (!pending.length)
                for (const [line, lines] of next)
                    edits.set(line, lines);
            staged = undefined;
            if (after === text)
                return 'pending';
            const temp = path + '.' + randomUUID() + '.tmp';
            writeFileSync(temp, after, { flag: 'wx', mode });
            try {
                if (read().text !== text)
                    throw Error(file + ' changed during the edit.');
                renameSync(temp, path);
            }
            catch (e) {
                unlinkSync(temp);
                throw e;
            }
            if (read().text !== after)
                throw Error('Unable to verify ' + file);
            text = after;
            return true;
        }, pending };
}
/** Only the local project can opt files in. Browser data never chooses a path. */
export function planSource(root, files, request, viewportWidth) {
    if (!files.length || !/^(?:please )?(?:create|build|make|change|move|add|insert|redesign|replace|rewrite|implement|turn|restyle|update|remove|put|give|rework|design)\b/i.test(request.trim())
        || /\b(?:preview only|do not (?:edit|modify|implement)|don't edit|explain|no changes|read[- ]only|plan only)\b/i.test(request))
        return;
    if (files.length > 16)
        return;
    const unique = [...new Set(files)];
    const styles = unique.filter(file => file.endsWith('.css'));
    const named = styles.filter(file => request.includes(file));
    const sheet = named.length === 1 ? named[0] : styles.length === 1 ? styles[0] : undefined;
    const candidate = sheet && openSource(root, sheet);
    const maxWidth = candidate ? mobileScope(request, candidate.original.join('\n'), viewportWidth) : undefined;
    const sources = maxWidth && candidate ? [candidate] : unique.map(file => candidate && candidate.file === file ? candidate : openSource(root, file));
    if (sources.reduce((n, s) => n + s.original.join('\n').length, 0) > 38000)
        return;
    const prompt = sources.map((source, index) => String.fromCharCode(65 + index) + ' ' + source.file + source.insertionHint + '\n' + source.original.map((line, i) => (i + 1) + ' ' + line).join('\n')).join('\n\n') +
        (maxWidth ? '\nMobile CSS overrides only. The editor appends each rule inside @media (max-width:' + maxWidth + 'px). Output A1+ followed by one complete CSS selector rule per line, then DONE. No media wrapper, deletions, groups or other files. Preserve existing rules by overriding just the needed properties.' : '');
    const changes = new Set();
    let cursor = 0, terminal = '', invalid = false, scopedCount = 1;
    let group = false, last = '';
    // Keep one instruction back until END so commit validates the combined file.
    let fileInGroup = '';
    return {
        prompt, changes, maxWidth,
        push(output, saved) {
            let end;
            while (!invalid && (end = output.indexOf('\n', cursor)) !== -1) {
                const raw = output.slice(cursor, end);
                let line = raw.trim();
                cursor = end + 1;
                if (!line)
                    continue;
                if (terminal) {
                    invalid = true;
                    return;
                }
                if (line === 'BEGIN' && !group && !sources.some(s => s.pending.length)) {
                    group = true;
                    fileInGroup = '';
                    continue;
                }
                if (group) {
                    // Some component replacements span indented lines. Only continue
                    // explicit grouped replacements; never treat prose as a patch.
                    if (last && /^(?:\s+\S|[}\])];?$)/.test(raw) && !/^[A-P]\d/.test(line) && !/^(?:BEGIN|END|DONE|MORE)$/.test(line)) {
                        last += '\n' + raw.trimEnd();
                        if (last.length > 12032) {
                            invalid = true;
                            return;
                        }
                        continue;
                    }
                    if (line === 'END' && last) {
                        group = false;
                        line = last;
                        last = '';
                    }
                    else {
                        if (!/^[A-P]\d/.test(line) || (fileInGroup && fileInGroup !== line[0])) {
                            invalid = true;
                            return;
                        }
                        fileInGroup = line[0];
                        [line, last] = [last, line];
                        if (!line)
                            continue;
                    }
                }
                if (line === 'DONE' || line === 'MORE') {
                    terminal = line;
                    continue;
                }
                const m = /^([A-P])(\d+)(?:-(\d+))?([+=]) ?([\s\S]+)$/.exec(line);
                const src = m && sources[m[1].charCodeAt(0) - 65];
                const result = m && src && m[5].length <= 12000 && src.commit(+m[2], +(m[3] || m[2]), m[4] === '+', m[5], group, maxWidth);
                if (!m || !src || !result) {
                    invalid = true;
                    return;
                }
                if (result === 'pending')
                    continue;
                changes.add(src.file);
                saved(src.file, maxWidth ? src.original.length + 1 + scopedCount++ : +m[2], m[5]);
            }
        },
        complete(output) {
            return !invalid && !group && !sources.some(s => s.pending.length) && changes.size > 0 && (terminal === 'DONE' ? !output.slice(cursor).trim() : !terminal && output.slice(cursor).trim() === 'DONE');
        }
    };
}
//# sourceMappingURL=sourceStream.js.map