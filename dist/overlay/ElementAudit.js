import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { Check, CheckCircle, AlertCircle, Info, ChevronRight, Code, RotateCcw } from './StudioIcons.js';
import { contrast, normalizeColor, solidSurface } from '../elementChecks.js';
export function checksFor(el, audit) {
    const styles = el.ownerDocument.defaultView.getComputedStyle(el);
    const checks = [];
    const text = el.innerText?.trim() || el.matches('input,textarea,select');
    if (text) {
        const bg = solidSurface(el);
        const ratio = bg && contrast(styles.color, bg);
        const large = parseFloat(styles.fontSize) >= 24 || (parseInt(styles.fontWeight) >= 700 && parseFloat(styles.fontSize) >= 18.67);
        const minimum = large ? 3 : 4.5;
        const suggested = bg && (contrast('#fff', bg) ?? 0) > (contrast('#000', bg) ?? 0) ? '#ffffff' : '#000000';
        checks.push(ratio ? {
            name: 'Text contrast', value: ratio.toFixed(2) + ':1', status: ratio >= minimum ? 'pass' : 'review',
            detail: 'Text against ' + bg + ' · aim for ' + minimum + ':1 or higher.', swatch: normalizeColor(styles.color),
            property: 'color', ...(ratio < minimum ? { fix: { color: suggested }, label: 'Try ' + suggested } : {})
        } : { name: 'Text contrast', value: 'Manual', status: 'unknown', detail: 'Check the rendered text over imagery, transparency or layered backgrounds.' });
    }
    if (el.matches('button,a[href],input,textarea,select,[role="button"],[role="tab"],[role="link"]')) {
        const { width, height } = el.getBoundingClientRect();
        const small = width < 44 || height < 44;
        checks.push({ name: 'Touch target', value: Math.round(width) + ' × ' + Math.round(height), status: small ? 'review' : 'pass',
            detail: 'A 44 × 44 px target gives fingers more room. Check spacing around adjacent actions.',
            ...(small ? { fix: { ...(width < 44 ? { 'min-width': '44px' } : {}), ...(height < 44 ? { 'min-height': '44px' } : {}) }, label: 'Try 44 px' } : {}) });
        const name = el.getAttribute('aria-label') || el.getAttribute('aria-labelledby')?.split(/\s+/).map(id => el.ownerDocument.getElementById(id)?.textContent).join(' ') ||
            el.innerText?.trim() || el.querySelector('img[alt]')?.getAttribute('alt') || el.getAttribute('title') ||
            ('labels' in el && el.labels?.[0]?.textContent);
        checks.push({ name: 'Control label', value: name ? 'Present' : 'Check', status: name ? 'pass' : 'review',
            detail: name ? String(name).trim().slice(0, 100) : 'No visible or associated label found. Check the accessible name in markup.', property: 'aria-label' });
    }
    const tokens = new Set(audit.appliedTokens);
    for (const issue of audit.violations) {
        const { actual, property, replacement, token } = issue;
        const ink = issue.type === 'color' && actual;
        checks.push({
            name: property ? (property[0].toUpperCase() + property.slice(1)).replace(/-/g, ' ') : issue.type,
            value: ink ? normalizeColor(ink).toUpperCase() : actual || 'Review',
            swatch: ink || undefined, property, status: 'review',
            detail: ink ? 'Outside the project palette. Keep this color if it’s intentional.' : token ?
                'Nearest spacing token: ' + token + (replacement ? ' · ' + replacement : '') + '.' : issue.message,
            ...(replacement && replacement !== actual && property ? { fix: { [property]: replacement }, label: 'Try ' + replacement } : {})
        });
    }
    if (tokens.size)
        checks.push({ name: 'Token matches', value: String(tokens.size), status: 'pass', detail: [...tokens].join(' · ') });
    return checks.sort((a, b) => Number(b.status === 'review') - Number(a.status === 'review'));
}
export function ElementAudit({ checks, fix, code, refresh }) {
    const review = checks.filter(c => c.status === 'review').length;
    const passed = checks.filter(c => c.status === 'pass').length;
    return _jsxs("section", { className: "dide-checks", "aria-label": "Element audit", children: [_jsxs("div", { className: "dide-check-heading", children: [_jsxs("div", { className: "dide-check-tally", "aria-live": "polite", children: [_jsxs("small", { children: [passed, " passed", checks.length - passed - review ? ' · ' + (checks.length - passed - review) + ' manual' : ''] }), _jsx("button", { "aria-label": "Recheck element", onClick: refresh, children: _jsx(RotateCcw, { size: 14 }) })] }), _jsx("div", { className: "dide-check-meter", "aria-hidden": true, children: checks.map((c, i) => _jsx("i", { "data-state": c.status }, i)) })] }), !checks.length && _jsx("p", { children: "No applicable checks for this element." }), checks.map((c, index) => {
                const Icon = c.status === 'pass' ? CheckCircle : c.status === 'review' ? AlertCircle : Info;
                return _jsxs("details", { className: "dide-check", "data-state": c.status, children: [_jsxs("summary", { children: [_jsx(Icon, { size: 15 }), _jsx("b", { children: c.name }), c.swatch && _jsx("i", { style: { backgroundColor: c.swatch } }), _jsx("span", { children: c.value }), _jsx(ChevronRight, { size: 13 })] }), _jsxs("div", { children: [_jsx("p", { children: c.detail }), c.status !== 'pass' && _jsxs("div", { className: "dide-check-actions", children: [c.fix && _jsxs("button", { "aria-label": 'Preview ' + c.name + ' fix', onClick: () => fix(c.fix), children: [_jsx(Check, { size: 13 }), c.label] }), _jsxs("button", { onClick: code, children: [_jsx(Code, { size: 14 }), "Open code"] })] })] })] }, c.name + index);
            })] });
}
//# sourceMappingURL=ElementAudit.js.map