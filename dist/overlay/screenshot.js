// Page screenshot via html-to-image, excluding Fieldwork's own UI.
import { toPng } from 'html-to-image';
export async function capturePage() {
    return toPng(document.body, {
        filter: (node) => {
            if (node instanceof HTMLElement && (node.hasAttribute('data-fieldwork') || node.hasAttribute('data-design-ide')))
                return false;
            return true;
        },
        pixelRatio: 1,
        backgroundColor: getComputedStyle(document.body).backgroundColor || '#ffffff',
        width: window.innerWidth,
        height: window.innerHeight,
        style: { margin: '0' }
    });
}
/** Composite the page screenshot with an annotation canvas into one PNG data URL. */
export async function compositeWithAnnotations(annotationCanvas) {
    const pageUrl = await capturePage();
    return new Promise((resolvePng, reject) => {
        const img = new Image();
        img.onload = () => {
            const out = document.createElement('canvas');
            out.width = window.innerWidth;
            out.height = window.innerHeight;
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