import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// User site (thitoo.github.io) is served from the domain root, so base stays '/'.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Resolve "paths" aliases from tsconfig.app.json (e.g. "@/components/...").
  resolve: { tsconfigPaths: true },
})
