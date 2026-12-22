import { markComponents } from './nextCapture.js';
// Work on an inert document. Never mount a copy of the IDE, secrets in
// form controls, nested browsing contexts or executable page markup.
function clean(root) {
    root.querySelectorAll('[data-design-ide],nextjs-portal,script,noscript,iframe,frame,object,embed,base,link,meta,template,style,foreignObject,animate,set').forEach(n => n.remove());
    for (const el of [root, ...root.querySelectorAll('*')]) {
        for (const attr of [...el.attributes]) {
            if (/^(?:on|srcdoc$|nonce$|integrity$|action$|formaction$|ping$|autofocus$|target$|value$|checked$|selected$)/i.test(attr.name) ||
                (attr.name.endsWith('href') && !attr.value.startsWith('#')))
                el.removeAttribute(attr.name);
        }
        if (el.matches('input[type=hidden]'))
            el.remove();
        if (el.matches('[contenteditable],textarea'))
            el.textContent = '';
    }
}
export function captureReplayPage(page, candidates = []) {
    const view = page.defaultView;
    if (!view || !page.body)
        return;
    try {
        const copy = page.implementation.createHTMLDocument('');
        const html = copy.importNode(page.documentElement, false);
        const body = copy.importNode(page.body, false);
        for (const child of page.body.childNodes) {
            if (child.nodeType === 1 && child.hasAttribute('data-design-ide'))
                continue;
            body.append(copy.importNode(child, true));
        }
        html.append(body);
        if (candidates.length)
            markComponents(page.body, body, candidates);
        clean(html);
        const sheets = [];
        for (const sheet of [...page.styleSheets, ...(page.adoptedStyleSheets ?? [])]) {
            const node = sheet.ownerNode;
            if (sheet.disabled || node?.closest('[data-design-ide]') && !['source', 'pending-edit', 'styles'].includes(node.dataset.designIde ?? ''))
                continue;
            try {
                const url = sheet.href ? new URL(sheet.href) : null;
                const file = url?.pathname || node?.dataset.sourceFile || node?.dataset.viteDevId?.split('?')[0] || '';
                const rules = [...sheet.cssRules].map(rule => rule.cssText).join('\n');
                const css = rules.replace(/url\("([^"]+)"\)/g, (match, path) => {
                    if (/^(?:#|data:|blob:)/.test(path))
                        return match;
                    return 'url("' + new URL(path, sheet.href || page.baseURI).href + '")';
                });
                sheets.push({ file, css, media: sheet.media.mediaText });
            }
            catch { /* Opaque cross-origin stylesheet. */ }
        }
        const { innerWidth: width, innerHeight: height, scrollX: x, scrollY: y } = view;
        const scripts = [...page.scripts].flatMap(el => {
            if (!el.src)
                return [];
            const url = new URL(el.src);
            return url.origin === page.location.origin && /\.[jt]sx?$/.test(url.pathname) ? [url.pathname.slice(1)] : [];
        });
        const route = new URL(page.baseURI);
        // Retain simple section anchors, never query strings or OAuth fragments.
        const path = route.pathname + (/^#[\w-]{1,80}$/.test(view.location.hash) ? view.location.hash : '');
        const components = [...new Set([...html.querySelectorAll('[data-fieldwork-component]')]
                .map(el => el.getAttribute('data-fieldwork-component')).filter(file => /\.[jt]sx?$/.test(file)))].slice(0, 32);
        return { width, height, x, y, path, html: html.outerHTML, sheets, scripts: scripts.slice(0, 32), components };
    }
    catch {
        return;
    }
}
export function parseReplayPage(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    clean(doc.documentElement);
    return doc;
}
// Keep the rest of the last working declaration block while a replacement
// is incomplete. Do not guess a value in the middle of a token.
export function streamingCSS(text, cursor, before) {
    const prefix = text.slice(0, cursor);
    const cut = Math.max(prefix.lastIndexOf(';'), prefix.lastIndexOf('}'));
    if (cut < 0 || cut < Math.max(0, prefix.lastIndexOf('{')))
        return before;
    const part = prefix.slice(0, cut + 1);
    const suffix = text.slice(cursor);
    const balance = (s) => (s.match(/{/g)?.length ?? 0) - (s.match(/}/g)?.length ?? 0);
    return part + '}'.repeat(Math.min(64, Math.max(0, balance(part) + balance(suffix)))) + suffix;
}
export function visualUpdate(s, page) {
    const css = new Map(s.css);
    const markup = s.preview || s.markup;
    if (s.before !== undefined) {
        if (s.file.endsWith('.css'))
            css.set(s.file, streamingCSS(s.text, s.cursor, s.before));
    }
    return { page, css: [...css], markup, inline: s.inline };
}
// The host sandbox forbids scripts, forms, downloads and popups. Use the
// recorded document's CSSOM in its original cascade order, not today's page.
export function renderPage(doc, update, reset) {
    const { page, css, markup, inline } = update;
    const parsed = parseReplayPage(markup || page.html);
    const changed = reset || doc.body.innerHTML !== parsed.body.innerHTML;
    if (changed) {
        for (const [dest, source] of [[doc.documentElement, parsed.documentElement], [doc.body, parsed.body]]) {
            for (const attr of [...dest.attributes])
                dest.removeAttribute(attr.name);
            for (const attr of source.attributes)
                dest.setAttribute(attr.name, attr.value);
        }
        doc.body.replaceChildren(...parsed.body.childNodes);
    }
    const sheets = page.sheets.map(s => ({ ...s }));
    if (markup) {
        const source = new DOMParser().parseFromString(markup, 'text/html');
        const styles = [...source.querySelectorAll('style')];
        if (styles.length) {
            for (let i = sheets.length - 1; i >= 0; i--)
                if (!sheets[i].file)
                    sheets.splice(i, 1);
            sheets.push(...styles.map(el => ({ file: '', css: el.textContent || '', media: el.media })));
        }
    }
    for (const [file, text] of css) {
        const existing = sheets.find(s => s.file === file || s.file.endsWith('/' + file));
        if (existing)
            existing.css = text;
        else
            sheets.push({ file, css: text, media: '' });
    }
    if (inline)
        sheets.push({ file: '', css: inline, media: '' });
    const styles = [...doc.head.querySelectorAll('style[data-sheet]')];
    sheets.forEach((sheet, i) => {
        const el = styles[i] ?? doc.createElement('style');
        if (!styles[i]) {
            el.dataset.sheet = String(i);
            doc.head.append(el);
        }
        if (el.media !== sheet.media)
            el.media = sheet.media;
        if (el.textContent !== sheet.css)
            el.textContent = sheet.css;
    });
    for (const old of styles.slice(sheets.length))
        old.remove();
    if (changed || reset)
        doc.defaultView?.scrollTo(page.x, page.y);
}
//# sourceMappingURL=replayPage.js.map