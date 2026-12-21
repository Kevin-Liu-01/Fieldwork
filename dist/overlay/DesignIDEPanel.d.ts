import React from 'react';
import type { DesignSystemConfig } from '../types.js';
import { OverlayClient } from './client.js';
import { type ProjectRequest } from './sourceEditor.js';
import { type DemoHistory } from './frame/DemoHistory.js';
interface DesignIDEPanelProps {
    designSystem: DesignSystemConfig;
    client: Pick<OverlayClient, 'state' | 'connect' | 'onStateChange' | 'onMessage' | 'send'>;
    sandbox?: ProjectRequest;
    demo?: DemoHistory;
    resetDemo?: () => void;
    port: number;
}
export declare function DesignIDEPanel({ designSystem: initialDesignSystem, client, port, sandbox, demo, resetDemo }: DesignIDEPanelProps): React.JSX.Element;
export {};
//# sourceMappingURL=DesignIDEPanel.d.ts.map