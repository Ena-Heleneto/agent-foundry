<template>
  <docs-layout-shell>
    <u-container :ui="{ base: 'tw:max-w-[47.5rem]' }">
      <u-page>
        <u-page-body>
          <slot />
        </u-page-body>
      </u-page>
    </u-container>
  </docs-layout-shell>
</template>
