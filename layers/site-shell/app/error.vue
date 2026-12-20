<script setup lang="ts">
const props = defineProps<{
  error: {
    statusCode: number;
    statusMessage?: string;
    message?: string;
  };
}>();

const message = computed(() => {
  if (props.error.statusCode === 404) {
    return 'お探しのページは見つかりませんでした。';
  }
  return props.error.statusMessage || '予期せぬエラーが発生しました。';
});

// 「トップに戻る」はサイトのトップ（/）へ行く。トップページが別のアプリにあるとき（ノート用アプリ）は、
// clearError の redirect に / を渡すと baseURL が付くため、ページ全体を読み込んで移動する
const { homeLink } = useSiteNav();
const handleError = () => {
  if (homeLink.value.external) {
    return navigateTo(homeLink.value.to, { external: true });
  }
  return clearError({ redirect: homeLink.value.to });
};
</script>

<template>
  <UApp>
    <SiteShell>
      <div class="max-w-2xl mx-auto py-16">
        <h1 class="text-[clamp(3rem,2rem+5vw,5rem)] leading-none font-bold text-highlighted tabular-nums">
          {{ error.statusCode }}
        </h1>
        <p class="mt-6 text-lg text-default">
          {{ message }}
        </p>
        <div class="mt-10">
          <UButton
            color="primary"
            variant="solid"
            @click="handleError"
          >
            トップに戻る
          </UButton>
        </div>
      </div>
    </SiteShell>
  </UApp>
</template>
