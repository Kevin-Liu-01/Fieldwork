import { defineConfig } from 'vite';
import { designIDE } from '@kevinliu/design-ide/vite';

export default defineConfig({
  plugins: [designIDE({
    agentProvider: 'codex',
    liveStylesheets: ['guide.css'],
    liveSources: 'auto',
    codexModel: process.env.DESIGN_IDE_MODEL || 'gpt-6-luna'
  })]
});
