<script setup lang="ts">
const connectLinks = [
  { icon: 'ri:github-fill', label: '@ryuhei373', url: 'https://github.com/ryuhei373' },
  { icon: 'ri:bluesky-fill', label: '@ryuhei373.dev', url: 'https://bsky.app/profile/ryuhei373.dev' },
  { icon: 'ri:twitter-x-fill', label: '@373_3', url: 'https://x.com/373_3' },
];

// 使っている技術はアプリごとに違うため、取り込む側の app.config.ts（siteShell.builtWith）から受け取る
const appConfig = useAppConfig();
const builtWith = computed(() => appConfig.siteShell.builtWith);
</script>

<template>
  <UFooter
    :ui="{
      root: 'border-t border-default mt-16 bg-elevated',
    }"
  >
    <template #top>
      <UContainer class="grid grid-cols-1 md:grid-cols-2 gap-8 py-12">
        <div>
          <h2 class="text-sm font-semibold text-highlighted mb-3">
            Connect
          </h2>
          <ul class="list-none p-0 m-0 space-y-2">
            <li
              v-for="link in connectLinks"
              :key="link.label"
            >
              <ULink
                :to="link.url"
                target="_blank"
                class="inline-flex items-center gap-2 text-sm text-muted hover:text-secondary underline"
                active-class=""
                inactive-class=""
              >
                <UIcon
                  :name="link.icon"
                  class="size-4"
                />
                {{ link.label }}
              </ULink>
            </li>
            <li>
              <ULink
                to="/rss.xml"
                external
                class="inline-flex items-center gap-2 text-sm text-muted hover:text-secondary underline"
                active-class=""
                inactive-class=""
              >
                <UIcon
                  name="ri:rss-fill"
                  class="size-4"
                />
                RSS
              </ULink>
            </li>
          </ul>
        </div>
        <div>
          <h2 class="text-sm font-semibold text-highlighted mb-3">
            Colophon
          </h2>
          <ul class="list-none p-0 m-0 space-y-2 text-sm text-muted">
            <li>Built with {{ builtWith }}</li>
            <li>Hosted on Cloudflare Workers</li>
            <li>
              Themed with
              <ULink
                to="https://stephango.com/flexoki"
                target="_blank"
                class="underline hover:text-secondary"
                active-class=""
                inactive-class=""
              >
                flexoki
              </ULink>
            </li>
            <li>
              <ULink
                to="https://github.com/ryuhei373/ryuhei373.dev"
                target="_blank"
                class="underline hover:text-secondary"
                active-class=""
                inactive-class=""
              >
                Source on GitHub
              </ULink>
            </li>
          </ul>
        </div>
      </UContainer>
    </template>
  </UFooter>
</template>
