import type { Plugin } from 'vite'
import { readFile } from 'node:fs/promises'
import { minifyShellScript } from '#build/utils/minify-shell-script'

/**
 * 将压缩后的安装入口交付到 core/install.sh。
 */
export default function vitePluginCurl(): Plugin {
  return {
    name: 'vite-plugin-curl',
    apply: 'build',

    /**
     * 读取安装脚本模板并直接写出最终入口资产。
     */
    async generateBundle() {
      const source = await readFile(new URL(import.meta.resolve('#install.source.sh')), 'utf8')
      this.emitFile({ type: 'asset', fileName: 'core/install.sh', source: minifyShellScript(source) })
    },
  }
}
