import { jsx as _jsx } from "react/jsx-runtime";
import codex from '@lobehub/icons-static-svg/icons/codex-color.svg';
import claude from '@lobehub/icons-static-svg/icons/claudecode-color.svg';
import { Terminal } from './StudioIcons.js';
export const agentName = { codex: 'Codex', claude: 'Claude Code', none: 'No agent' };
export function AgentMark({ provider, size = 18 }) {
    if (provider === 'none')
        return _jsx(Terminal, { size: size });
    return _jsx("img", { className: "dide-agent-mark", "data-provider": provider, alt: "", "aria-hidden": "true", width: size, height: size, src: provider === 'claude' ? claude : codex });
}
//# sourceMappingURL=AgentMark.js.map