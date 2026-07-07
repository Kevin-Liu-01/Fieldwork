/**
 * ToolbarPanel: Unified toolbar + center writing box + artifact display
 *
 * Layout:
 * ┌─────────────────────────────────┐
 * │ 🎯 📋 🖌️ 📸 ✓ 💬 │ Writing Box  │
 * │ Tools (left)      │ Center area  │
 * │                   │ + Artifacts  │
 * └─────────────────────────────────┘
 *
 * Tools:
 * - Pick element (🎯)
 * - Command palette (📋)
 * - Draw/annotate (🖌️)
 * - Capture version (📸)
 * - Run audit (✓)
 * - Chat with Claude (💬)
 */
import React from 'react';
interface ToolbarPanelProps {
    onToolClick: (tool: string) => void;
    activeTools: Set<string>;
    artifacts: Artifact[];
    onRemoveArtifact: (id: string) => void;
    writingBoxContent: string;
    onWritingBoxChange: (content: string) => void;
}
export interface Artifact {
    id: string;
    name: string;
    type: 'screenshot' | 'drawing' | 'audit' | 'version' | 'chat';
    data: any;
    timestamp: number;
}
export declare function ToolbarPanel({ onToolClick, activeTools, artifacts, onRemoveArtifact, writingBoxContent, onWritingBoxChange, }: ToolbarPanelProps): React.JSX.Element;
export {};
//# sourceMappingURL=ToolbarPanel.d.ts.map