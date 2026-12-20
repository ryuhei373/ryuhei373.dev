// ryuhei373.dev の外枠（テーマ・ヘッダー・フッター・ナビ）の Layer
// ブログとノート用アプリが取り込む。詳細は README.md を参照
import { fileURLToPath } from 'node:url';

export default defineNuxtConfig({
  modules: ['@nuxt/ui'],

  // Layer の nuxt.config では ~ が取り込む側の srcDir を指すため、この Layer からの絶対パスで書く
  css: [fileURLToPath(new URL('./app/assets/css/main.css', import.meta.url))],

  colorMode: {
    preference: 'light',
    fallback: 'light',
    classSuffix: '',
  },

  vite: {
    build: {
      // Vite 8 で CSS の minify が lightningcss になり、既定ターゲットでは
      // light-dark() が互換変換される。変換後の補助変数は Nuxt UI が
      // color-scheme を宣言する body にしか付かず、:root で使う
      // light-dark() が壊れるため、対応ブラウザを対象にして変換を抑止する
      cssTarget: ['chrome123', 'edge123', 'firefox120', 'safari17.5'],
    },
  },

  icon: {
    clientBundle: {
      scan: true,
    },
  },
});
