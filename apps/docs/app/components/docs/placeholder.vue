<script setup lang="ts">
/**
 * 模块标题同时用于正文标题和浏览器页面标题。
 */
const props = defineProps<{ title: string }>()

useSeoMeta({ title: () => props.title })
</script>

<template>
  <div>
    <h1 text="3xl sm:4xl slate-950" tracking="tight" leading="tight" font="bold" m="0">
      {{ props.title }}
    </h1>
    <p mt="4" text="slate-600">
      内容待补充
    </p>
  </div>
</template>
