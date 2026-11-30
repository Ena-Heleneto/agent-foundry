import type { Plugin } from 'vite'
import { execFileSync } from 'node:child_process'
import { readdir, rm } from 'node:fs/promises'
import { join, relative, resolve } from 'node:path'

/**
 * 将展开的 core/payload 打包为 core/payload.gz。
 */
export default function vitePluginPackSha(): Plugin {
  return {
    name: 'vite-plugin-pack-sha',
    apply: 'build',
    writeBundle: {
      order: 'post',
      sequential: true,
      /**
       * 等候引擎和技能写入最终目录，再打包同次 payload。
       */
      async handler({ dir }) {
        if (!dir)
          this.error('技能归档需要输出目录')

        /**
         * 包内路径以展开 payload 为根。
         */
        const payload = join(dir, 'core/payload')
        /**
         * 使用稳定顺序打包 payload 的普通文件。
         */
        const files = (await readdir(payload, { recursive: true, withFileTypes: true }))
          .filter(entry => entry.isFile())
          .map(entry => relative(payload, join(entry.parentPath, entry.name)))
          .sort()
        /**
         * 归档路径独立于 tar 读文件时使用的工作目录。
         */
        const archive = resolve(dir, 'core/payload.gz')
        try {
          execFileSync('tar', ['-czf', archive, '--mtime=@0', '--null', '--files-from=-'], {
            cwd: payload,
            input: files.map(name => `${name}\0`).join(''),
          })
        }
        catch (error) {
          await rm(archive, { force: true })
          throw error
        }
      },
    },
  }
}
