import { defineConfig } from 'vite';
import { fieldwork } from '@kevinliu/fieldwork/vite';

export default defineConfig({
  plugins: [fieldwork()]
});
