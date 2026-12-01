import type { Plugin } from 'vite'

/**
 * 文档入口及两组样例集合和技能。路径提供稳定标识，标题供内容索引读取。
 */
const placeholderDocuments = {
  'docs/index.md': '技能文档',
  'docs/frontend/index.md': '前端技能',
  'docs/frontend/vue-reactivity.md': 'Vue 响应式',
  'docs/workflow/index.md': '工作流技能',
  'docs/workflow/speckit-specify.md': 'Spec Kit 规格编写',
}

/**
 * 在本次 Vite 输出中生成文档站用于扫描验收的占位 Markdown。
 *
 * @returns 文档构建插件。
 */
export default function vitePluginDocs(): Plugin {
  return {
    name: 'vite-plugin-docs',
    apply: 'build',

    /**
     * 通过打包器输出 Markdown，使文件随本次构建的输出目录交付。
     */
    generateBundle() {
      for (const [fileName, title] of Object.entries(placeholderDocuments)) {
        this.emitFile({
          type: 'asset',
          fileName,
          source: `---\ntitle: ${JSON.stringify(title)}\n---\n\n文档待补充。\n`,
        })
      }
    },
  }
}
