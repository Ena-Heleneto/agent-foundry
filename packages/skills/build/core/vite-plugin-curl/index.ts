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
     * 从插件同目录读取安装脚本模板并写出入口资产。
     */
    async generateBundle() {
      /**
       * 用于生成安装入口的 Bash 模板源码。
       */
      const source = await readFile(new URL('./install.source.sh', import.meta.url), 'utf8')
      this.emitFile({ type: 'asset', fileName: 'core/install.sh', source: minifyShellScript(source) })
    },
  }
}
