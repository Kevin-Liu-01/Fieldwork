import React from 'react';
import type { VersionRecord } from '../../protocol.js';
interface VersionRailProps {
    versions: VersionRecord[];
    selectedId?: string;
    daemonBase: string;
    onCapture: () => void;
    onHistory: () => void;
    disabled: boolean;
    demo?: boolean;
    onReplay?: (version: VersionRecord) => void;
    canReplay?: (version: VersionRecord) => boolean;
    onSelect: (version: VersionRecord) => void;
    onOpenEvidence: (version: VersionRecord) => void;
    onCompare: (version: VersionRecord) => void;
    onRevise?: (version: VersionRecord) => void;
}
export declare function VersionRail({ versions, selectedId, daemonBase, onSelect, onCapture, onHistory, disabled, demo, onReplay, canReplay, onOpenEvidence, onCompare, onRevise }: VersionRailProps): React.JSX.Element;
export {};
//# sourceMappingURL=VersionRail.d.ts.map