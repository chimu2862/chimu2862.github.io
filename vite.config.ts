import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 部署时 base 使用仓库名，例如 https://username.github.io/repo-name/
// 如果使用 username.github.io 作为项目名（即用户主页仓库），则 base 应为 './'
export default defineConfig({
  plugins: [react()],
  base: './',
})
