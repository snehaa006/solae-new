import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// `vite build --mode preview` makes a self-contained build (relative asset
// paths + hash routing) that works from any static host or sub-folder.
export default defineConfig(({ mode }) => ({
  base: mode === 'preview' ? './' : '/',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
  define: { __HASH_ROUTER__: JSON.stringify(mode === 'preview') },
  build: {
    outDir: mode === 'preview' ? 'dist-preview' : 'dist',
    chunkSizeWarningLimit: 400,
    rolldownOptions: {
      output: {
        // long-lived vendor chunks cache across deploys
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'router', test: /node_modules[\\/]react-router/ },
            { name: 'motion', test: /node_modules[\\/](gsap|@gsap|lenis)[\\/]/ },
            { name: 'ui', test: /node_modules[\\/](radix-ui|@radix-ui|@floating-ui|sonner|lucide-react|tailwind-merge|clsx|class-variance-authority|react-remove-scroll.*|tslib|aria-hidden|use-.*)[\\/]/ },
          ],
        },
      },
    },
  },
}))
