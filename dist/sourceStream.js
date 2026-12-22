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
    return /^(?:(?:[\w-]+|\([\w-]+\)|\[[\w-]+\])\/)*[\w-]+\.(?:html|css|[jt]sx?)$/.test(file) &&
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
function sourceFile(root, file) {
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
    const loader = file.split('.').pop();
    const save = (text, after) => {
        if (Buffer.byteLength(after) > 64000)
            throw Error('Source exceeds 64 KB.');
        const before = read();
        if (before.text !== text)
            throw Error(file + ' changed during the edit. Review it before retrying.');
        const temp = path + '.' + randomUUID() + '.tmp';
        writeFileSync(temp, after, { flag: 'wx', mode: before.mode });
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
    };
    return { read, save, loader };
}
// Share the agent's file boundary and optimistic conflict check. The browser
// can choose an approved file, never extend the project's list.
export function inspectSource(root, allowed, file, edit) {
    if (!allowed.includes(file))
        throw Error('This source is not enabled for editing.');
    const source = sourceFile(root, file);
    if (!edit)
        return source.read().text;
    if (typeof edit.text !== 'string' || typeof edit.before !== 'string' || edit.text.length > 64000)
        throw Error('Invalid or oversized edit.');
    try {
        check(edit.text, source.loader);
    }
    catch (e) {
        throw Error(e instanceof Error ? e.message.split('\n').slice(-1)[0].slice(0, 160) : 'Invalid syntax.');
    }
    source.save(edit.before, edit.text);
    return edit.text;
}
function openSource(root, file) {
    const { read, save, loader } = sourceFile(root, file);
    let { text } = read();
    const original = text.split('\n');
    const eof = original.length > 1 && original.at(-1) === '' ? original.length - 1 : original.length;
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
    let closed;
    const pending = [];
    let anchor = 0;
    const scopedRules = [];
    // The patch protocol uses an optional space after "=". Keep the existing
    // indentation for a single JSX replacement when the model omits it.
    const align = (row, code) => /^[jt]sx$/.test(loader) && /^\S/.test(code)
        ? (original[row - 1]?.match(/^[ \t]+/)?.[0] ?? '') + code : code;
    // Project the unfinished instructions onto the exact same original-line
    // coordinates as commit. Never mutate staged edits or write partial syntax.
    function preview(lines, maxWidth) {
        const next = new Map(staged ?? edits);
        let row = 0, offset = 0;
        for (const line of lines) {
            const m = instruction.exec(line);
            if (!m || m[5].length > 12000)
                return;
            const start = +m[2], end = +(m[3] || m[2]), insert = m[4] === '+';
            if (maxWidth) {
                row = original.length;
                const rule = [original.at(-1), '@media (max-width:' + maxWidth + 'px) {', ...scopedRules, '  ' + m[5]].join('\n');
                next.set(row, [rule, '}']);
                offset = rule.length;
                continue;
            }
            if (start < 1 || end > original.length || end < start || (insert && end !== start))
                return;
            row = start;
            const items = insert ? [...next.get(start) ?? [original[start - 1]], ...pending, m[5]] : [start === end ? align(start, m[5]) : m[5]];
            next.set(start, items);
            for (let i = start + 1; i <= end; i++)
                next.set(i, []);
            offset = items.join('\n').length;
        }
        const flatten = (line, i) => next.get(i + 1) ?? [line];
        const prefix = original.slice(0, row - 1).flatMap(flatten);
        const cursor = prefix.reduce((n, line) => n + line.length + 1, 0) + offset;
        const text = original.flatMap(flatten).join('\n');
        if (row && text.length <= 64000)
            return { file, text, cursor };
    }
    return { file, original, eof, insertionHint, preview,
        finishContainer() {
            // If the model switches files without the closing tag, the balanced
            // HTML already validated and saved by containerEnd is authoritative.
            if (!closed || !pending.length)
                return;
            for (const [line, items] of closed)
                edits.set(line, items);
            pending.length = 0;
            closed = undefined;
        },
        get appended() { return (edits.get(eof)?.length ?? 1) - 1; },
        commit(start, end, insert, code, grouped = false, maxWidth, ready) {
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
            const chunk = [...pending, !insert && start === end ? align(start, code) : code].join('\n');
            closed = undefined;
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
                closed = next;
            }
            if (!pending.length)
                for (const [line, lines] of next)
                    edits.set(line, lines);
            staged = undefined;
            if (after === text)
                return 'pending';
            // The last model token can include the newline that commits this hunk.
            // Publish that complete revision before the write, not just its prefix.
            if (/^[jt]sx?$/.test(loader) && ready) {
                const cursor = original.slice(0, start).flatMap((line, i) => next.get(i + 1) ?? [line]).join('\n').length;
                ready({ file, text: after, cursor });
            }
            save(text, after);
            text = after;
            return true;
        }, pending };
}
const instruction = /^([A-P])(\d+)(?:-(\d+))?([+=]) ?([\s\S]+)$/;
/** Only the local project can opt files in. Browser data never chooses a path. */
export function planSource(root, files, request, viewportWidth) {
    // "In src/Card.tsx change …" is an edit, just like "Change … in src/Card.tsx".
    // Only strip the prefix for an explicitly approved source.
    const command = request.trim().replace(/^in ([\w./-]+),?\s+/i, (prefix, file) => files.includes(file) ? '' : prefix);
    if (!files.length || !/^(?:please )?(?:create|build|make|change|move|add|insert|redesign|replace|rewrite|implement|turn|restyle|update|remove|put|give|rework|design)\b/i.test(command)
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
    // Vite accepts implicit document bodies. An uneditable template should
    // not prevent streaming into its valid TSX modules.
    const sources = maxWidth && candidate ? [candidate] : unique.flatMap(file => {
        try {
            return [candidate && candidate.file === file ? candidate : openSource(root, file)];
        }
        catch (error) {
            if (file.endsWith('.html') && error instanceof Error && error.message === 'HTML requires an explicit body')
                return [];
            throw error;
        }
    });
    if (!sources.length)
        return;
    if (sources.reduce((n, s) => n + s.original.join('\n').length, 0) > 38000)
        return;
    const prompt = sources.map((source, index) => {
        const key = String.fromCharCode(65 + index);
        const hint = source.file.endsWith('.css') ? ' (append each new rule using ' + key + '+ without a number)' :
            source.insertionHint && !/\b(?:under|below|above|before|beside|next to|inside|after)\b/i.test(request) ? source.insertionHint : '';
        return key + ' ' + source.file + hint + '\n' + source.original.map((line, i) => (i + 1) + ' ' + line).join('\n');
    }).join('\n\n') +
        (maxWidth ? '\nMobile CSS overrides only. The editor appends each rule inside @media (max-width:' + maxWidth + 'px). Output A1+ followed by one complete CSS selector rule per line, then DONE. No media wrapper, deletions, groups or other files. Preserve existing rules by overriding just the needed properties.' : '');
    const changes = new Set();
    let cursor = 0, terminal = '', invalid = false, scopedCount = 1;
    let group = false, last = '';
    // Keep one instruction back until END so commit validates the combined file.
    let fileInGroup = '';
    function normalize(line) {
        // Some completed JSX edits put the protocol terminator after the
        // closing tag. Never render that marker as literal sibling text.
        if (/^[A-P]\d+=/.test(line) && /\.[jt]sx$/.test(sources[line.charCodeAt(0) - 65]?.file ?? ''))
            line = line.replace(/>\s+DONE$/, '>');
        const m = /^([A-P])(\d*)\+/.exec(line);
        if (!m)
            return line;
        const src = sources[m[1].charCodeAt(0) - 65];
        if (!src?.file.endsWith('.css'))
            return line;
        // Some models count newly appended lines. Only accept the exact next
        // virtual row after an actual EOF append, never an arbitrary bad anchor.
        if (!m[2] || +m[2] === src.eof + src.appended && src.appended)
            return m[1] + src.eof + '+' + line.slice(m[0].length);
        return line;
    }
    return {
        prompt, changes, maxWidth,
        preview(output) {
            if (invalid || terminal)
                return;
            let tail = normalize(output.slice(cursor));
            if (last && /^\s+\S/.test(tail))
                tail = last + '\n' + tail;
            const m = instruction.exec(tail);
            if (!m || (fileInGroup && group && m[1] !== fileInGroup))
                return;
            const src = sources[m[1].charCodeAt(0) - 65];
            return src?.preview(last && !tail.startsWith(last + '\n') ? [last, tail] : [tail], maxWidth);
        },
        push(output, saved, ready) {
            let end;
            while (!invalid && (end = output.indexOf('\n', cursor)) !== -1) {
                const raw = output.slice(cursor, end);
                let line = normalize(raw.trim());
                cursor = end + 1;
                if (!line)
                    continue;
                if (line === 'BEGIN' || /^[A-P][+\d]/.test(line)) {
                    for (const [i, src] of sources.entries()) {
                        if (line === 'BEGIN' || i !== line.charCodeAt(0) - 65)
                            src.finishContainer();
                    }
                }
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
                const m = instruction.exec(line);
                const src = m && sources[m[1].charCodeAt(0) - 65];
                const result = m && src && m[5].length <= 12000 && src.commit(+m[2], +(m[3] || m[2]), m[4] === '+', m[5], group, maxWidth, ready);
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
        // A successful Codex turn can end with a complete replacement and no
        // trailing newline/DONE. Flush it only at EOF, never on partial deltas.
        finish(output, saved, ready) {
            if (this.complete(output))
                return true;
            if (invalid || terminal || group || maxWidth || !/^[A-P]\d+=.+$/.test(output.trim()) ||
                !/\.[jt]sx?$/.test(sources[output.trim().charCodeAt(0) - 65]?.file ?? ''))
                return false;
            this.push(output + '\n', saved, ready);
            return this.complete(output + '\nDONE');
        },
        complete(output) {
            return !invalid && !group && !sources.some(s => s.pending.length) && changes.size > 0 && (terminal === 'DONE' ? !output.slice(cursor).trim() : !terminal && output.slice(cursor).trim() === 'DONE');
        }
    };
}
//# sourceMappingURL=sourceStream.js.map