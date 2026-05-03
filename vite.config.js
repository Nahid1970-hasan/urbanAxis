import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, rootDir, '')

  return {
    plugins: [react()],
    server: {
      host: env.VITE_FRONTEND_HOST || '127.0.0.1',
      port: Number(env.VITE_PORT) || 5173,
      strictPort: true,
    },
    preview: {
      host: env.VITE_FRONTEND_HOST || '127.0.0.1',
      port: Number(env.VITE_PORT) || 5173,
      strictPort: true,
    },
  }
})
