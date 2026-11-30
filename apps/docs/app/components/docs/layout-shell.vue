<template>
  <div min-h="screen" bg="slate-50" text="slate-900">
    <a href="#main-content" position="absolute" left="4" top="-20 focus:4" z="60" bg="white" p="3" text="brand">跳到正文</a>
    <u-header title="Agent Foundry" :toggle="false" />
    <u-main id="main-content" tabindex="-1">
      <slot />
    </u-main>
  </div>
</template>
