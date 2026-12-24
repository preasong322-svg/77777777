import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // 本项目含 1,200+ 动态导入分块（逐章注释懒加载）：
    // 1) 关闭 gzip 体积汇报以大幅降低构建内存占用
    // 2) manualChunks 将「逐章」分块按书卷聚合（66 卷注释 + 49 卷章导览 + 46 卷考据），
    //    分块数从 ~1,250 降至 ~170，构建内存可控且运行时按卷懒加载依旧生效
    reportCompressedSize: false,
    chunkSizeWarningLimit: 4000,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          const commentary = id.match(/src\/data\/commentary\/([a-z0-9]+)\//)
          if (commentary) return `commentary-${commentary[1]}`
          const guides = id.match(/src\/data\/chapter_guides\/([a-z0-9]+)\.ts/)
          if (guides) return `guides-${guides[1]}`
          const enrich = id.match(/src\/data\/enrichment\/([a-z0-9]+)\.ts/)
          if (enrich) return `enrich-${enrich[1]}`
          return undefined
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
})
