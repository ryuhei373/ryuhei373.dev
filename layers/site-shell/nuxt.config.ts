// ryuhei373.dev のサイトの見た目と外枠（文字・本文幅・部品の上書き・ヘッダー・フッター・ナビ・エラーページ）の Layer
// ブログとノート用アプリが取り込む。配色は nuxt-layer-flexoki から取り込む。詳細は README.md を参照
import { fileURLToPath } from 'node:url';

export default defineNuxtConfig({
  // 取り込む側の node_modules から解決される。取り込む側の依存に nuxt-layer-flexoki が要る
  extends: ['nuxt-layer-flexoki'],

  modules: ['@nuxt/ui'],

  app: {
    head: {
      htmlAttrs: {
        lang: 'ja',
      },
    },
    // 遷移の CSS は app/assets/css/main.css にある
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  // Layer の nuxt.config では ~ が取り込む側の srcDir を指すため、この Layer からの絶対パスで書く
  css: [fileURLToPath(new URL('./app/assets/css/main.css', import.meta.url))],

  colorMode: {
    preference: 'light',
    fallback: 'light',
    classSuffix: '',
  },

  icon: {
    clientBundle: {
      scan: true,
    },
  },
});
