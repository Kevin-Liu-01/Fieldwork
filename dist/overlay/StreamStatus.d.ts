import React from 'react';
import type { AgentPhase } from '../protocol.js';
export type RunState = {
    phase: AgentPhase | 'review' | 'success' | 'error' | 'stopped' | 'warning';
    target?: string;
    targets?: string[];
    detail?: string;
    start: number;
    elapsed?: number;
};
export declare function StreamLabel({ run, preview }: {
    run: RunState;
    preview?: boolean;
}): React.JSX.Element;
export declare function StreamTarget({ run, page }: {
    run: RunState;
    page: Document;
}): React.JSX.Element;
//# sourceMappingURL=StreamStatus.d.ts.map