<template>
  <docs-layout-shell>
    <u-container>
      <u-page>
        <template #left>
          <u-page-aside aria-hidden="true" />
        </template>

        <u-page-body>
          <slot />
        </u-page-body>
      </u-page>
    </u-container>
  </docs-layout-shell>
</template>
