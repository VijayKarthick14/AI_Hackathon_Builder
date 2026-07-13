import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/users': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true
      },
      '/hackathons': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true
      },
      '/ai': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true
      },
      '/analysis': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true
      },
      '/architecture': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true
      },
      '/techstack': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true
      },
      '/evaluation': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true
      }
    }
  }
})
