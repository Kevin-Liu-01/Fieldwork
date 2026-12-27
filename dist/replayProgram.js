import { posix } from 'node:path';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';
// Resolve only archived, opted-in frontend modules. No filesystem fallback,
// user plugins, project config, package resolution or network during playback.
export async function compileReplay(entries, sources, components = false) {
    if (!entries.length || !entries.every(file => sources.has(file)))
        return '';
    const contents = entries.map((file, i) => components ?
        'import * as Component' + i + ' from ' + JSON.stringify('./' + file) + ';window.__fieldworkReact.mount(' + JSON.stringify(file) + ',Component' + i + ');' :
        'import ' + JSON.stringify('./' + file)).join(';');
    try {
        const result = await build({
            stdin: { contents }, jsx: 'automatic',
            bundle: true, write: false, format: 'iife', platform: 'browser', logLevel: 'silent',
            target: 'es2020', define: { 'import.meta.hot': 'false', 'import.meta.url': 'document.baseURI' },
            plugins: [{ name: 'recording', setup(ctx) {
                        ctx.onResolve({ filter: /.*/ }, args => {
                            if (args.path === '@kevinliu/fieldwork/records')
                                return { path: args.path, namespace: 'records' };
                            if (['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime'].includes(args.path))
                                return { path: args.path, namespace: 'runtime' };
                            if (!/^\.{1,2}\//.test(args.path))
                                throw Error('External dependency');
                            const name = posix.join(posix.dirname(args.importer), args.path);
                            if (name.endsWith('.css'))
                                return { path: name, namespace: 'style' };
                            const file = ['', '.js', '.ts', '.jsx', '.tsx', '/index.js', '/index.ts', '/index.jsx', '/index.tsx'].map(s => name + s).find(f => sources.has(f));
                            if (!file)
                                throw Error('Missing module');
                            return { path: file, namespace: 'archive' };
                        });
                        ctx.onLoad({ filter: /.*/, namespace: 'style' }, () => ({ contents: '' }));
                        // Archived components keep rendering but never register a live writer.
                        ctx.onLoad({ filter: /.*/, namespace: 'records' }, () => ({ contents: 'export const recordSource = () => null;' }));
                        ctx.onLoad({ filter: /.*/, namespace: 'runtime' }, ({ path }) => ({
                            contents: 'module.exports=window.__fieldworkReact.modules[' + JSON.stringify(path) + '];'
                        }));
                        ctx.onLoad({ filter: /.*/, namespace: 'archive' }, ({ path }) => ({
                            contents: sources.get(path), loader: posix.extname(path).slice(1)
                        }));
                    } }]
        });
        return result.outputFiles[0].text;
    }
    catch {
        return '';
    }
}
// Compile on demand, not while capturing or on every streamed token. A
// project requiring an unavailable dependency keeps its rendered DOM instead.
export async function prepareReplay(data) {
    if (!data.scripts)
        return data;
    const first = data.events.find(e => e.type === 'page');
    if (first?.type !== 'page')
        return data;
    const components = !!first.page.components?.length;
    const files = new Map(Object.entries(data.scripts));
    const entries = (components ? first.page.components : first.page.scripts)?.filter(file => files.has(file)) ?? [];
    data.program = await compileReplay(entries, files, components);
    if (!data.program)
        return data;
    let remaining = 8 * 1024 * 1024 - data.program.length, builds = 0;
    let draft;
    for (const event of data.events) {
        // A tool retry may reindent a streamed edit. Match only within the
        // same turn, and require identical compiled output (including literals).
        if (event.type === 'prompt' || event.type === 'stopped' || event.type === 'agent-error')
            draft = undefined;
        if (event.type === 'agent-writing' && event.draft)
            draft = { ...event.draft };
        if (event.type === 'agent-append' && draft && draft.text.length <= 64000) {
            draft.text = draft.text.slice(0, draft.cursor) + event.added + draft.text.slice(draft.cursor);
            draft.cursor += event.added.length;
        }
        if ((event.type !== 'agent-edit' && event.type !== 'source-save') || !files.has(event.file))
            continue;
        files.set(event.file, event.text);
        if (++builds > 64 || remaining <= 0) {
            event.program = '';
            continue;
        }
        event.program = await compileReplay(entries, files, components);
        remaining -= event.program.length;
        if (event.type === 'agent-edit' && event.program && draft?.file === event.file &&
            draft.text !== event.text && draft.text.replace(/^[ \t]+/gm, '').trimEnd() === event.text.replace(/^[ \t]+/gm, '').trimEnd()) {
            const candidate = new Map(files).set(event.file, draft.text);
            if (await compileReplay(entries, candidate, components) === event.program)
                event.equivalentDraft = draft.text;
        }
        draft = undefined;
    }
    if ([data.program, ...data.events.map(e => e.program)].some(p => p?.includes('window.__fieldworkReact')))
        data.runtime = await readFile(new URL('./replay-react.js', import.meta.url), 'utf8');
    return data;
}
//# sourceMappingURL=replayProgram.js.map