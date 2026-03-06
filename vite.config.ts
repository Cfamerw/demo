import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '0.0.0.0', // 监听所有网络接口
    port: 5173,       // 指定端口（可选）
    strictPort: true, // 如果端口被占用，不会尝试下一个可用端口
    open: true,       // 启动时自动打开浏览器（可选）
    cors: true,       // 启用CORS
  }
})