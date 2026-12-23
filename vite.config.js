import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works on GitHub Pages (/Portfolio/) or any host root.
export default defineConfig({
  base: './',
  plugins: [react()],
})
