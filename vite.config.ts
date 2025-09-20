import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@icons": "/src/assets/icons",
      "@components": "/src/components",
      "@state": "/src/state",
      "@styles": "/src/styles",
      "@interfaces": "/src/interfaces",
    }
  }
})
