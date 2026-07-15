import React from 'react';
import type { DesignSystemConfig } from '../types.js';
import { OverlayClient } from './client.js';
interface DesignIDEPanelProps {
    designSystem: DesignSystemConfig;
    client: OverlayClient;
    port: number;
}
export declare function DesignIDEPanel({ designSystem: initialDesignSystem, client, port }: DesignIDEPanelProps): React.JSX.Element | null;
export {};
//# sourceMappingURL=DesignIDEPanel.d.ts.map