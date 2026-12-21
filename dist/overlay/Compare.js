import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { ChevronsLeftRight } from './StudioIcons.js';
export function Compare({ versions, base }) {
    const [position, setPosition] = useState(50);
    const [before, after] = versions;
    const range = useRef(null);
    useEffect(() => {
        range.current?.focus({ preventScroll: true });
        range.current?.scrollIntoView({ block: 'center' });
    }, [before.id, after.id]);
    return _jsxs("div", { children: [_jsxs("div", { className: "dide-compare", style: { '--split': position + '%' }, children: [_jsx("img", { src: base + before.screenshotPath, alt: before.name }), _jsx("img", { src: base + after.screenshotPath, alt: after.name }), _jsx("i", { children: _jsx(ChevronsLeftRight, { size: 20 }) }), _jsx("input", { ref: range, type: "range", min: "0", max: "100", "aria-label": "Compare screenshots", value: position, onChange: e => setPosition(+e.target.value) })] }), _jsxs("div", { className: "dide-section-head", children: [_jsx("span", { children: before.name }), _jsx("span", { children: after.name })] })] });
}
//# sourceMappingURL=Compare.js.map