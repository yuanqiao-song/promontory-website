import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: {
      plugins: [
        tailwindcss({ content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'] }),
        autoprefixer(),
      ],
    },
  },
  build: { manifest: true, target: ['es2020', 'safari14'] },
  server: { allowedHosts: ['d3bba2b138808191b8ac6a4e4ed09525--3000--preview.chatgpt.site'] },
  preview: { allowedHosts: ['d3bba2b138808191b8ac6a4e4ed09525--3000--preview.chatgpt.site'] },
});
