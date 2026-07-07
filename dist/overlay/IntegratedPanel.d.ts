/**
 * IntegratedPanel: Main component that combines Frame, Toolbar, Canvas, and Evaluator
 *
 * Manages state for:
 * - Active tools and tabs
 * - Toolbar visibility and writing box
 * - Drawing canvas
 * - Element selection and auditing
 * - Artifact management
 */
import React from 'react';
import { OverlayClient } from './client.js';
import type { DesignSystemConfig } from '../types.js';
interface IntegratedPanelProps {
    client: OverlayClient;
    port: number;
    designSystem?: DesignSystemConfig;
}
export declare function IntegratedPanel({ client, port, designSystem }: IntegratedPanelProps): React.JSX.Element;
export {};
//# sourceMappingURL=IntegratedPanel.d.ts.map