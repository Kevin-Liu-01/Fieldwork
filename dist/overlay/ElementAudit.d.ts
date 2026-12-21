import React from 'react';
import type { UIElementAudit } from '../types.js';
import type { Edits } from './liveStyles.js';
type CheckItem = {
    name: string;
    value: string;
    detail: string;
    status: 'pass' | 'review' | 'unknown';
    swatch?: string;
    property?: string;
    fix?: Edits;
    label?: string;
};
export declare function checksFor(el: HTMLElement, audit: UIElementAudit): CheckItem[];
export declare function ElementAudit({ checks, fix, code, refresh }: {
    checks: CheckItem[];
    fix: (edits: Edits) => void;
    code: () => void;
    refresh: () => void;
}): React.JSX.Element;
export {};
//# sourceMappingURL=ElementAudit.d.ts.map