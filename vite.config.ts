import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/confirmation-hopital/',
  plugins: [
    react(),
    tailwindcss(),
  ],
})
