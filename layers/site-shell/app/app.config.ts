export default defineAppConfig({
  siteShell: {
    // 取り込む側のアプリ。ナビのリンクを、自分のアプリ内のページか、もう一方のアプリのページかで出し分ける
    // （app/composables/useSiteNav.ts）
    app: 'blog' as 'blog' | 'notes',
    // ナビに Notes を出す。ノート用アプリの公開時に、取り込む側の app.config.ts で true にする
    showNotes: false,
    // フッターの「Built with」に続ける文。アプリごとに使っている技術を書く
    builtWith: 'Nuxt 4 / Nuxt UI',
  },
  ui: {
    icons: {
      light: 'i-ph-sun-bold',
      dark: 'i-ph-moon-bold',
    },
    container: {
      base: 'w-full max-w-(--ui-container) mx-auto px-6 py-8',
    },
    prose: {
      a: {
        base: 'text-primary hover:text-secondary underline hover:underline border-none hover:border-none',
      },
      code: {
        base: 'px-1 mx-0.5 py-0.5 text-sm font-mono font-medium rounded-md inline-block break-words max-w-full',
      },
    },
    kbd: {
      compoundVariants: [
        {
          color: 'neutral',
          variant: 'outline',
          class: 'ring-0 border border-muted bg-muted text-default',
        },
      ],
    },
    page: {
      slots: {
        root: 'mt-8',
      },
    },
    pageHeader: {
      slots: {
        root: 'border-b-0 py-0',
        title: 'text-[clamp(1.875rem,1.75rem+0.625vw,2.25rem)] sm:text-[clamp(1.875rem,1.75rem+0.625vw,2.25rem)] leading-tight text-pretty font-bold text-highlighted',
      },
    },
  },
});
