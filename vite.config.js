import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Tauri 需要一些特殊配置
export default defineConfig({
  plugins: [react()],
  // 防止 Vite 在 Tauri 打开前清屏
  clearScreen: false,
  server: {
    // Tauri 要求端口固定
    port: 5173,
    strictPort: true,
  },
});
