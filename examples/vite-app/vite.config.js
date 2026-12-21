import { defineConfig } from 'vite';
import { fieldwork } from '@kevinliu/fieldwork/vite';

export default defineConfig({
  plugins: [fieldwork({
    agentProvider: 'codex',
    liveStylesheets: ['guide.css'],
    liveSources: 'auto',
    codexModel: process.env.DESIGN_IDE_MODEL || 'gpt-6-luna'
  })]
});
