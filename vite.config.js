import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Configured with relative base ('./') so builds deploy cleanly to GitHub Pages
// under any repository subpath as well as root domains.
export default defineConfig({
  base: './',
  plugins: [react()],
})
