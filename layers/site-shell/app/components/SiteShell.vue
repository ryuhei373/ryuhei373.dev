<!--
  ページ全体の外枠（ヘッダー + 本文幅のコンテナ + フッター）。
  取り込む側の app.vue で <UApp> の中に置き、既定のスロットにページを入れる
-->
<template>
  <AppHeader />
  <AppMobileNav />
  <UContainer as="main">
    <slot />
  </UContainer>
  <AppFooter />
</template>
