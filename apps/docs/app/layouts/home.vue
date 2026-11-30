<template>
  <docs-layout-shell>
    <u-page :ui="{ root: 'tw:px-4 tw:sm:px-6 tw:lg:px-8' }">
      <u-page-body>
        <slot />
      </u-page-body>
    </u-page>
  </docs-layout-shell>
</template>
