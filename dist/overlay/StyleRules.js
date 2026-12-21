import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useRef, useState } from 'react';
import { matchedRules, validValue, hexColor } from './ruleReader.js';
import { Plus, Search, X, RotateCcw } from './StudioIcons.js';
function Value({ name, value, override, change }) {
    const [input, setInput] = useState();
    const before = useRef();
    const update = (next) => {
        setInput(next);
        if (validValue(name, next))
            change(name, next);
    };
    return _jsx("input", { "aria-label": 'Edit ' + name, value: input ?? value, spellCheck: false, title: input ?? value, onFocus: e => { before.current = override; e.target.select(); }, onBlur: () => setInput(undefined), "aria-invalid": input !== undefined && !validValue(name, input), onChange: e => update(e.target.value), onKeyDown: e => {
            if (e.key === 'Escape' && input !== undefined)
                change(name, before.current);
            if (e.key === 'Enter' || e.key === 'Escape') {
                e.currentTarget.blur();
                e.stopPropagation();
            }
            const number = /^(-?[\d.]+)([a-z%]*)$/.exec(input ?? value);
            if (number && ['ArrowUp', 'ArrowDown'].includes(e.key)) {
                e.preventDefault();
                const step = (e.key === 'ArrowUp' ? 1 : -1) * (e.shiftKey ? 10 : e.altKey ? .1 : 1);
                update(+(+number[1] + step).toFixed(3) + number[2]);
            }
        } });
}
export function StyleRules({ el, edits, change }) {
    const [filter, setFilter] = useState('');
    const [computed, setComputed] = useState(false);
    const [adding, setAdding] = useState(false);
    const [key, setKey] = useState(''), [val, setVal] = useState('');
    const query = filter.toLowerCase().trim();
    const match = (s) => s.toLowerCase().includes(query);
    const styles = el.ownerDocument.defaultView.getComputedStyle(el);
    const values = computed ? [...styles].filter(k => match(k + ' ' + styles.getPropertyValue(k))) : [];
    const rules = computed ? [] : matchedRules(el).map(rule => ({ ...rule, properties: rule.properties
            .filter(p => match([p.name, p.value, rule.selector, rule.origin, rule.inherited].join(' '))) })).filter(r => r.properties.length);
    const first = new Map();
    rules.forEach((r, i) => r.properties.forEach(({ name }) => { if (!first.has(name))
        first.set(name, i); }));
    const dirty = Object.entries(edits).filter(([name, v]) => !first.has(name) && match(name + ' ' + v));
    return _jsxs("section", { className: "dide-rules", children: [_jsxs("div", { className: "dide-rule-tools", children: [_jsxs("label", { children: [_jsx(Search, { size: 14 }), _jsx("input", { value: filter, type: "search", "aria-label": "Filter CSS", placeholder: "Filter CSS", onChange: e => setFilter(e.target.value) })] }), _jsx("button", { "aria-pressed": computed, onClick: () => setComputed(!computed), children: "Computed" }), _jsx("button", { "aria-label": "Add property", "aria-expanded": adding, onClick: () => setAdding(!adding), children: adding ? _jsx(X, { size: 15 }) : _jsx(Plus, { size: 15 }) })] }), adding && _jsxs("form", { className: "dide-new-property", onSubmit: e => {
                    e.preventDefault();
                    if (!validValue(key, val))
                        return;
                    change(key, val);
                    setKey('');
                    setVal('');
                    setAdding(false);
                    setFilter('');
                    setComputed(false);
                }, children: [_jsx("input", { className: "dide-input", autoFocus: true, placeholder: "Property", "aria-label": "Property", value: key, onChange: e => setKey(e.target.value) }), _jsx("input", { className: "dide-input", placeholder: "Value", "aria-label": "Property value", value: val, onChange: e => setVal(e.target.value) }), _jsx("button", { disabled: !validValue(key, val), children: "Add" })] }), computed ? _jsxs("div", { className: "dide-resolved", children: [values.map(k => _jsxs("div", { children: [_jsx("code", { children: k }), _jsx("span", { children: styles.getPropertyValue(k) })] }, k)), !values.length && _jsx("small", { children: "No matching properties" })] }) : _jsxs(_Fragment, { children: [dirty.length > 0 && _jsxs("div", { className: "dide-overrides", children: [_jsx("strong", { children: "Local overrides" }), dirty.map(([name, value]) => _jsxs("div", { className: "dide-declaration", children: [_jsx("button", { "aria-label": 'Reset ' + name, onClick: () => change(name), children: _jsx(RotateCcw, { size: 12 }) }), _jsxs("code", { children: [name, ":"] }), _jsx(Value, { name: name, value: value, override: value, change: change })] }, name))] }), !rules.length && _jsx("small", { children: query ? 'No matching rules' : 'No accessible rules. Try Computed.' }), rules.map((rule, i) => _jsxs(React.Fragment, { children: [rule.inherited && rules[i - 1]?.inherited !== rule.inherited && _jsxs("small", { className: "dide-inherited", children: ["Inherited from ", _jsx("code", { children: rule.inherited })] }), _jsxs("details", { className: "dide-rule", open: !!query || (!rule.inherited && i < 3), children: [_jsxs("summary", { children: [_jsx("span", { title: rule.selector, children: rule.selector }), _jsx("small", { title: rule.origin, children: rule.origin })] }), rule.media && _jsxs("small", { children: ["@media ", rule.media] }), rule.properties.map(({ name, value, important }) => {
                                        const override = edits[name], local = first.get(name) === i && override && override !== 'unset';
                                        const shown = local ? override : value;
                                        const hex = hexColor(shown);
                                        return _jsxs("div", { className: "dide-declaration", "data-overridden": !!override && !local, "data-local": !!local, children: [_jsx("input", { type: "checkbox", checked: edits[name] !== 'unset', "aria-label": 'Enable ' + name, title: "Toggle an unset override for this element", onChange: e => change(name, e.target.checked ? undefined : 'unset') }), _jsxs("code", { title: name, children: [name, ":"] }), hex && _jsx("input", { type: "color", "aria-label": 'Choose ' + name, value: hex.slice(0, 7), onChange: e => change(name, e.target.value + hex.slice(7)) }), _jsx(Value, { name: name, value: hex || shown, override: override, change: change }), important && _jsx("b", { title: "!important", children: "!" }), local && _jsx("button", { title: 'Reset to ' + value, "aria-label": 'Reset ' + name, onClick: () => change(name), children: _jsx(RotateCcw, { size: 12 }) })] }, name);
                                    })] })] }, rule.origin + rule.selector + i))] })] });
}
//# sourceMappingURL=StyleRules.js.map