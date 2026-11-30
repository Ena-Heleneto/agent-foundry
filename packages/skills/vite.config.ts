import { defineConfig } from 'vite'
import vitePluginCurl from '#build/plugins/vite-plugin-curl/index'
import vitePluginEngine from '#build/plugins/vite-plugin-engine/index'
import vitePluginPackSha from '#build/plugins/vite-plugin-pack-sha/index'
import vitePluginSkill from '#build/plugins/vite-plugin-skill/index'
import vitePluginVersion from '#build/plugins/vite-plugin-version/index'
/**
 * 注册技能、curl、统一版本、引擎和技能归档插件，统一输出到 dist。
 * 复用技能虚拟入口驱动构建，不交付占位 JS 文件。
 * 各插件从 Vite 构建环境取得当次模式。
 */
export default defineConfig({
  publicDir: false,
  // plugins: [skillCollectionsPlugin(), createDirectoriesPlugin()],
  plugins: [vitePluginSkill(), vitePluginCurl(), vitePluginVersion(), vitePluginEngine(), vitePluginPackSha()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rolldownOptions: { input: ['virtual:skill'] },
  },
})
