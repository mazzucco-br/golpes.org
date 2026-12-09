import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { paginasCompartilhamento } from './scripts/paginas-compartilhamento';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), paginasCompartilhamento()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
