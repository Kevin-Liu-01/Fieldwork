import { defineConfig } from 'vite';
import { designIDE } from '@kevinliu/design-ide/vite';

export default defineConfig({
  plugins: [designIDE({ agentProvider: 'codex' })]
});
