import React from 'react';
import type { DesignSystemConfig } from '../types.js';
import { OverlayClient } from './client.js';
interface FieldworkPanelProps {
    designSystem: DesignSystemConfig;
    client: OverlayClient;
    port: number;
}
export declare function FieldworkPanel({ designSystem: initialDesignSystem, client, port }: FieldworkPanelProps): React.JSX.Element | null;
export {};
//# sourceMappingURL=FieldworkPanel.d.ts.map