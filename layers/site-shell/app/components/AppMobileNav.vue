<script setup lang="ts">
const { items: navItems, ui: navUi } = useSiteNav();
</script>

<template>
  <div class="sm:hidden">
    <UContainer class="h-11 py-0 flex items-center">
      <UNavigationMenu
        :items="navItems"
        variant="link"
        :ui="{ ...navUi, list: '-mx-2' }"
      />
    </UContainer>
  </div>
</template>
