<script setup lang="ts">
const { items: navItems, ui: navUi, homeLink } = useSiteNav();

// UHeader の to は NuxtLink に渡され baseURL が付くため、トップページが別のアプリにあるとき
// （ノート用アプリ）は left スロットで external のリンクに差し替える。
// 差し替えたリンクの class は、UHeader の title のクラス（Nuxt UI のテーマ + ui.title）と揃えている
</script>

<template>
  <UHeader
    to="/"
    title="ryuhei373.dev"
    :toggle="false"
    :ui="{
      title: 'items-center gap-3 text-primary hover:text-secondary',
    }"
  >
    <template
      v-if="homeLink.external"
      #left
    >
      <ULink
        v-bind="homeLink"
        aria-label="ryuhei373.dev"
        data-slot="title"
        class="shrink-0 font-bold text-xl flex items-center gap-3 text-primary hover:text-secondary"
      >
        <UAvatar
          :as="{ img: 'img' }"
          src="https://github.com/ryuhei373.png"
          alt="373.3 のアバター"
        />
        <span>ryuhei373.dev</span>
      </ULink>
    </template>
    <template #title>
      <UAvatar
        :as="{ img: 'img' }"
        src="https://github.com/ryuhei373.png"
        alt="373.3 のアバター"
      />
      <span>ryuhei373.dev</span>
    </template>
    <template #right>
      <UNavigationMenu
        :items="navItems"
        variant="link"
        :ui="navUi"
        class="hidden sm:flex"
      />
      <DarkModeToggleSwitch />
    </template>
  </UHeader>
</template>
