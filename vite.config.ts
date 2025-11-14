import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
// import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['quagga', 'gl-matrix'],
    esbuildOptions: {
      define: {
        global: 'globalThis'
      }
    }
  },
  resolve: {
    alias: {
      'gl-matrix': 'gl-matrix/gl-matrix.js'
    }
  },
  define: {
    global: 'globalThis',
    'window.global': 'globalThis',
    'globalThis.glMatrixArrayType': 'Float32Array',
  },
  esbuild: {
    logOverride: { 'this-is-undefined-in-esm': 'silent' }
  },
  build: {
    rollupOptions: {
      onwarn() {
        // Suppress all warnings
        return;
      }
    }
  },
  server: {
    https: false, // Set to true if you need HTTPS for camera access
    host: true
  }
})
