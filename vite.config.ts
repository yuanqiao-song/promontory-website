import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  build: { manifest: true, target: ['es2020', 'safari14'] },
  server: { allowedHosts: ['d3bba2b138808191b8ac6a4e4ed09525--3000--preview.chatgpt.site'] },
  preview: { allowedHosts: ['d3bba2b138808191b8ac6a4e4ed09525--3000--preview.chatgpt.site'] },
});
