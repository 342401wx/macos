import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 45678,
    strictPort: false,
    // 允许所有主机访问（Cloudflare 隧道需要）
    host: '0.0.0.0',
    // 允许跨域
    cors: true,
    // 允许任何 Host 头（解决 Cloudflare 隧道 403 问题）
    allowedHosts: true,
  },
  preview: {
    port: 45678,
    host: '0.0.0.0',
    cors: true,
    allowedHosts: true,
  },
})
