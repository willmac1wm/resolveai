import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Optimize for mobile
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'ai-vendor': ['@google/generative-ai'],
        },
      },
    },
  },
  // Base path for mobile app
  base: './',
  // Optimize dependencies
  optimizeDeps: {
    include: ['react', 'react-dom', '@google/generative-ai', '@supabase/supabase-js'],
  },
});