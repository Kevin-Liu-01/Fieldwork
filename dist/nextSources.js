import { readdirSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { join, relative, resolve, basename, dirname } from 'node:path';
import { buildSync, transformSync } from 'esbuild';
import { inspectSource, isClientSource } from './sourceStream.js';
// Read the development manifest as data. Never import a Next config,
// execute manifest code, or accept file paths suggested by a browser.
function clientReferences(root) {
    const paths = new Set();
    let budget = 512, bytes = 16 * 1024 * 1024;
    function visit(dir, depth) {
        if (depth > 16 || budget <= 0 || bytes <= 0)
            return;
        try {
            if (realpathSync(dir) !== dir)
                return;
            for (const entry of readdirSync(dir, { withFileTypes: true })) {
                if (--budget < 0 || bytes <= 0)
                    return;
                const path = join(dir, entry.name);
                if (entry.isDirectory()) {
                    visit(path, depth + 1);
                    continue;
                }
                if (!entry.isFile() || !entry.name.endsWith('_client-reference-manifest.js'))
                    continue;
                const size = statSync(path).size;
                if (size > bytes)
                    continue;
                bytes -= size;
                const manifest = readFileSync(path, 'utf8');
                for (const [, id] of manifest.matchAll(/"([^"\n]+?\.[jt]sx?)"/g)) {
                    let file;
                    if (id.startsWith('[project]/')) {
                        // Turbopack's workspace root can be above the Next app.
                        const path = id.slice(10);
                        const parts = path.split('/');
                        file = path;
                        for (let i = 1; i < parts.length; i++) {
                            const prefix = parts.slice(0, i).join('/');
                            if (root.endsWith('/' + prefix))
                                file = parts.slice(i).join('/');
                        }
                    }
                    else if (id.startsWith(root + '/'))
                        file = relative(root, id);
                    else
                        continue;
                    if (isClientSource(file) && paths.size < 64)
                        paths.add(file);
                }
            }
        }
        catch { /* Next may be rebuilding or not running yet. */ }
    }
    for (const folder of ['.next/dev/server/app', '.next/server/app']) {
        visit(join(root, folder), 0);
        if (paths.size)
            break;
    }
    return paths;
}
export function clientComponents(root, files) {
    const components = [];
    for (const file of files.slice(0, 32)) {
        if (!/\.[jt]sx?$/.test(file))
            continue;
        try {
            const text = inspectSource(root, files, file);
            const loader = file.split('.').pop();
            const { code } = transformSync(text, { loader, format: 'esm', sourcefile: file, logLevel: 'silent' });
            if (!code.startsWith('"use client";'))
                continue;
            const exports = code.match(/\nexport \{\n([^}]+)\};\s*$/)?.[1] ?? '';
            for (const item of exports.split(',')) {
                const [local, exportName = local] = item.trim().split(' as ');
                const name = local.endsWith('_default') ? basename(file).split('.')[0] : local;
                if (/^[A-Z][\w$]*$/.test(name))
                    components.push({ file, name, exportName });
            }
        }
        catch { /* Missing, redirected, oversized or invalid files stay disabled. */ }
    }
    return components;
}
// Parse the import graph without executing code or asking esbuild to resolve
// paths from disk. Each local edge gets the editor's size and symlink checks.
function clientGraph(root, components) {
    const files = new Set();
    const pending = [...new Set(components.map(c => c.file))];
    const seen = new Set();
    while (pending.length && files.size < 32 && seen.size < 128) {
        const file = pending.shift();
        if (seen.has(file) || !isClientSource(file))
            continue;
        seen.add(file);
        try {
            const contents = inspectSource(root, [file], file);
            if (file.endsWith('.css')) {
                files.add(file);
                continue;
            }
            const loader = file.split('.').pop();
            const result = buildSync({ stdin: { contents, loader }, write: false, bundle: true, external: ['*'],
                metafile: true, format: 'esm', logLevel: 'silent' });
            const imports = result.metafile.inputs['<stdin>'].imports;
            if (/["']use server["']/.test(contents) ||
                imports.some(i => ['server-only', 'next/headers', 'next/server'].includes(i.path) || i.path.startsWith('node:')))
                continue;
            files.add(file);
            for (const item of imports) {
                if (!/^\.{1,2}\//.test(item.path))
                    continue;
                const path = join(dirname(file), item.path);
                for (const ext of ['', '.tsx', '.ts', '.jsx', '.js', '/index.tsx', '/index.ts', '/index.jsx', '/index.js']) {
                    const name = path + ext;
                    if (!isClientSource(name))
                        continue;
                    try {
                        if (!statSync(join(root, name)).isFile())
                            continue;
                        pending.push(name);
                        break;
                    }
                    catch { /* Try the next extension. */ }
                }
            }
        }
        catch { /* A missing dependency is not an editor permission. */ }
    }
    return { files: [...files], components: components.filter(c => files.has(c.file)) };
}
export function nextProject(directory) {
    const root = realpathSync(resolve(directory));
    let until = 0, graph;
    return () => {
        if (Date.now() >= until) {
            graph = clientGraph(root, clientComponents(root, [...clientReferences(root)]));
            until = Date.now() + 750;
        }
        return graph;
    };
}
//# sourceMappingURL=nextSources.js.map