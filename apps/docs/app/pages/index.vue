<script setup lang="ts">
/**
 * 首页占位使用预留章节空间的宽幅布局。
 */
definePageMeta({ layout: 'home' })

/**
 * 首页浏览器标题直接使用站点名称。
 */
useHead({ titleTemplate: '%s' })
</script>

<template>
  <docs-placeholder title="Agent Foundry" />
</template>
