<script setup lang="ts">
/**
 * 集合占位页沿用技能文档的正文和侧栏位置。
 */
definePageMeta({ layout: 'skill' })

/**
 * 当前集合标识用于校验两个约定的样例路由及显示集合标题。
 */
const collection = useRoute().params.collection

if (collection !== 'frontend' && collection !== 'workflow')
  throw createError({ statusCode: 404, statusMessage: 'Not Found', message: '文档不存在', fatal: true })
</script>

<template>
  <docs-placeholder :title="`${collection} 集合`" />
</template>
