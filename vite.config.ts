import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig(({ mode }) => {
  // Preserve existing preview and deployment compatibility.
  const emitSourcemaps = mode === 'development'
  const publicUrl = (process.env.PELUQUERIAS_PUBLIC_URL || process.env.FIGMA_PUBLIC_URL)?.replace(/\/+$/, '')
  const host = process.env.PELUQUERIAS_DEV_SERVER_HOST || process.env.FIGMA_DEV_SERVER_HOST || '0.0.0.0'
  const port = parseInt(process.env.PORT || '8443')

  return {
    base: publicUrl ? `${publicUrl}/` : '/',
    build: {
      sourcemap: emitSourcemaps ? 'inline' : false,
      minify: !emitSourcemaps,
    },
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: { '@': path.resolve(__dirname, './src') },
    },
    server: { host, port, strictPort: true, watch: { ignored: ['**/.figma/**'] } },
    preview: { host, port },
  }
})
