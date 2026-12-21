import { posix } from 'node:path';
import { build } from 'esbuild';
// Resolve only archived, opted-in frontend modules. No filesystem fallback,
// user plugins, project config, package resolution or network during playback.
export async function compileReplay(entries, sources) {
    if (!entries.length || !entries.every(file => sources.has(file)))
        return '';
    try {
        const result = await build({
            stdin: { contents: entries.map(file => 'import ' + JSON.stringify('./' + file)).join(';') },
            bundle: true, write: false, format: 'iife', platform: 'browser', logLevel: 'silent',
            target: 'es2020', define: { 'import.meta.hot': 'false', 'import.meta.url': 'document.baseURI' },
            plugins: [{ name: 'recording', setup(ctx) {
                        ctx.onResolve({ filter: /.*/ }, args => {
                            if (!/^\.{1,2}\//.test(args.path))
                                throw Error('External dependency');
                            const name = posix.join(posix.dirname(args.importer), args.path);
                            if (name.endsWith('.css'))
                                return { path: name, namespace: 'style' };
                            const file = ['', '.js', '.ts', '.jsx', '.tsx', '/index.js', '/index.ts'].map(s => name + s).find(f => sources.has(f));
                            if (!file)
                                throw Error('Missing module');
                            return { path: file, namespace: 'archive' };
                        });
                        ctx.onLoad({ filter: /.*/, namespace: 'style' }, () => ({ contents: '' }));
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
    if (first?.type !== 'page' || !first.page.scripts?.length)
        return data;
    const entries = first.page.scripts;
    const files = new Map(Object.entries(data.scripts));
    data.program = await compileReplay(entries, files);
    if (!data.program)
        return data;
    let remaining = 8 * 1024 * 1024 - data.program.length, builds = 0;
    for (const event of data.events) {
        if ((event.type !== 'agent-edit' && event.type !== 'source-save') || !files.has(event.file))
            continue;
        files.set(event.file, event.text);
        if (++builds > 64 || remaining <= 0) {
            event.program = '';
            continue;
        }
        event.program = await compileReplay(entries, files);
        remaining -= event.program.length;
    }
    return data;
}
//# sourceMappingURL=replayProgram.js.map