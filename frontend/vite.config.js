import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // ✅ AGREGAR ESTO para Render
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
})