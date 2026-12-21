// Page screenshot via html-to-image, excluding the Design IDE's own UI.
import { toPng } from 'html-to-image';
export async function capturePage(document = window.document) {
    const view = document.defaultView;
    const transparent = 'rgba(0, 0, 0, 0)';
    const background = [document.body, document.documentElement].map(el => getComputedStyle(el).backgroundColor)
        .find(color => color && color !== transparent);
    return toPng(document.body, {
        filter: (node) => {
            if (node instanceof view.HTMLElement && node.hasAttribute('data-design-ide'))
                return false;
            return true;
        },
        pixelRatio: 1,
        backgroundColor: background || '#ffffff',
        width: view.innerWidth,
        height: view.innerHeight,
        style: {
            margin: '0',
            width: getComputedStyle(document.body).width,
            height: getComputedStyle(document.body).height,
            translate: `${document.body.getBoundingClientRect().left}px ${document.body.getBoundingClientRect().top}px`
        }
    });
}
/** Composite the page screenshot with an annotation canvas into one PNG data URL. */
export async function compositeWithAnnotations(annotationCanvas, prepared, page = document) {
    const pageUrl = (await prepared) || await capturePage(page);
    return new Promise((resolvePng, reject) => {
        const img = new Image();
        img.onload = () => {
            const out = document.createElement('canvas');
            out.width = annotationCanvas.width;
            out.height = annotationCanvas.height;
            const ctx = out.getContext('2d');
            if (!ctx)
                return reject(new Error('no 2d context'));
            ctx.drawImage(img, 0, 0, out.width, out.height);
            ctx.drawImage(annotationCanvas, 0, 0, out.width, out.height);
            resolvePng(out.toDataURL('image/png'));
        };
        img.onerror = reject;
        img.src = pageUrl;
    });
}
//# sourceMappingURL=screenshot.js.map