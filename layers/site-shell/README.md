# site-shell layer

ryuhei373.dev のサイトの見た目と外枠（文字の設定・本文幅・部品の上書き・ヘッダー・フッター・ナビ・エラーページ・ページ遷移）をまとめた Nuxt Layer。

ryuhei373.dev は、ブログ（このリポジトリ、`/` 以下）とノート用アプリ（[notes-ryuhei373-dev](https://github.com/ryuhei373/notes-ryuhei373-dev)、`/notes` 以下）の 2 つの Nuxt アプリで配信している。2 つのアプリがこの Layer を取り込み、同じ見た目で表示する。2 つは別々のアプリなので、アプリをまたぐ移動はページ全体の読み込みになる。

ブログからは、Nuxt 4 が `layers/*` を自動で extends するため、`nuxt.config.ts` への追記は不要。

## 置き場所の分け方

見た目に関わるものを 3 段に分けて置く。

| 段 | 置き場所 | 中身 | 置き場所を決める問い |
|---|---|---|---|
| 1. Flexoki のテーマ | [nuxt-layer-flexoki](https://github.com/ryuhei373/nuxt-layer-flexoki)（別リポジトリ） | 色のスケール、Nuxt UI の色の変数（`--ui-bg` など）への割り当て、`ui.colors` | ryuhei373.dev を知らなくても成り立つか |
| 2. サイトの見た目と外枠 | この Layer | 文字の設定、本文幅、部品の上書き（prose・kbd・page・pageHeader・container・icons）、ヘッダー・フッター・ナビ、サイト名、`lang`、エラーページ、ページ遷移 | 2 つのアプリで同じであるべきか |
| 3. 各アプリ | ブログ / ノート用アプリ | ページ、コンテンツ、SEO・OG 画像・RSS・サイトマップ・standard.site など | そのアプリだけのものか |

この Layer が段 1 を `extends` で取り込み、各アプリはこの Layer だけを `extends` する。

アプリごとに事実が違うもの（フッターの「Built with」に続ける技術名など）は、この Layer に置いたうえで、値を各アプリの `app.config.ts` から渡す。エラーページのタイトル・`noindex` のような SEO の扱いは段 3 なので、この Layer のエラーページには含めず、各アプリで付ける（ブログは `app/plugins/error-seo.ts`）。

## 中身

| ファイル | 役割 |
|---|---|
| `nuxt.config.ts` | nuxt-layer-flexoki の取り込み、`@nuxt/ui` の登録、CSS の読み込み、`lang`・ページ遷移・カラーモード・アイコンの設定 |
| `app/app.config.ts` | Nuxt UI の部品の上書き（アイコン・コンテナ幅・prose など）と、外枠の設定（`siteShell`） |
| `app/assets/css/main.css` | Tailwind CSS・Nuxt UI・Flexoki のパレットの読み込み、文字の設定、本文幅、ページ遷移の CSS |
| `app/error.vue` | エラーページ（外枠の中に、ステータスコード・メッセージ・「トップに戻る」を出す） |
| `app/components/SiteShell.vue` | ページ全体の外枠（ヘッダー + 本文幅のコンテナ + フッター） |
| `app/components/AppHeader.vue` | ヘッダー（サイト名・ナビ・ダークモード切り替え） |
| `app/components/AppMobileNav.vue` | 幅の狭い画面でヘッダーの下に出すナビ |
| `app/components/AppFooter.vue` | フッター |
| `app/components/DarkModeToggleSwitch.vue` | ダークモード切り替え |
| `app/composables/useSiteNav.ts` | ナビの項目と、リンク先のアプリに合わせたリンクの出し分け |

## 取り込む側が用意するもの

### 依存パッケージ

この Layer の `nuxt.config.ts` で宣言した modules・CSS・`extends` は取り込む側に合成されるが、パッケージ自体は取り込む側の `node_modules` から解決される。次を取り込む側の直接の依存に入れる。

- `nuxt`
- `@nuxt/ui`
- `tailwindcss`（`app/assets/css/main.css` の `@import "tailwindcss"` を解決する）
- `nuxt-layer-flexoki`（`github:ryuhei373/nuxt-layer-flexoki#v0.2.4` 以降。この Layer の `extends: ['nuxt-layer-flexoki']` を解決する）
- `@iconify-json/ph`、`@iconify-json/ri`（ダークモード切り替えとフッターのアイコン）

ブログは pnpm の `shamefullyHoist` で `@nuxt/ui` の依存が巻き上げられているため、`tailwindcss` を直接の依存に書いていない。

### 設定

`nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  // main の最新を取り込む。ビルドのたびに取得される
  extends: ['github:ryuhei373/ryuhei373.dev/layers/site-shell'],
  app: {
    baseURL: '/notes/',
  },
});
```

`app/app.config.ts`:

```ts
export default defineAppConfig({
  siteShell: {
    // 取り込む側のアプリ（'blog' か 'notes'）
    app: 'notes',
    // フッターの「Built with」に続ける文
    builtWith: 'Nuxt 4 / Nuxt UI',
  },
});
```

| キー | 既定値 | 説明 |
|---|---|---|
| `siteShell.app` | `'blog'` | 取り込む側のアプリ。ナビのリンクを出し分けるのに使う |
| `siteShell.showNotes` | `false` | ナビに Notes を出す |
| `siteShell.builtWith` | `'Nuxt 4 / Nuxt UI'` | フッターの「Built with」に続ける文。使っている技術はアプリごとに違うため、各アプリで書く |

`lang` はこの Layer が `ja` にする。`prefix` などの `<html>` の SEO に関する属性は取り込む側で設定する。

### 外枠の使い方

`app/app.vue` で `<UApp>` の中に `<SiteShell>` を置き、既定のスロットにページを入れる。

```vue
<template>
  <UApp>
    <SiteShell>
      <NuxtPage />
    </SiteShell>
  </UApp>
</template>
```

エラーページはこの Layer の `app/error.vue` を使う。取り込む側に `error.vue` を置くと、そちらが優先される。

## ナビのリンクの出し分け

ナビの項目は `app/composables/useSiteNav.ts` に、サイト内の絶対パス（`/`、`/notes`、`/slides` など）で書く。`/notes` 以下はノート用アプリ、それ以外はブログのページとして扱い、`siteShell.app` と比べてリンクの出し方を決める。

| リンク先 | 出し方 |
|---|---|
| 表示中のアプリのページ | baseURL を除いたパスを `to` にする。クライアント側でルーティングし、ページを表示中なら選択表示になる |
| もう一方のアプリのページ | パスをそのまま `to` にして `external` を付ける。NuxtLink は baseURL を付けず、ページ全体を読み込む通常のリンクになる |
| RSS（`/rss.xml`） | どちらのアプリからでも `external` |

ノート用アプリのページはすべて Notes の配下なので、ノート用アプリでは Notes を常に選択表示にする。

ヘッダーのサイト名のリンクと、エラーページの「トップに戻る」も同じ規則でトップページ（`/`）へ行く。ノート用アプリでは、`UHeader` の `to` や `clearError` の `redirect` に `/` を渡すと baseURL が付いて `/notes/` になるため、それぞれ `external` のリンク・`navigateTo` の `external` に差し替えている。

## Tailwind CSS のクラスの検出

リモートの Layer は、取り込む側の `node_modules/.c12/<名前>_<ハッシュ>/` に展開される。Tailwind CSS v4 は `node_modules` を自動では走査しないが、Nuxt UI のモジュールが全 Layer の `app/` を `@source` に加えるため、この Layer のコンポーネントで使うクラスも取り込む側の CSS に出力される。Layer の CSS に `@source` を書く必要はない。

## CSS のビルドターゲット

`light-dark()` を変換させないための `vite.build.cssTarget` は、nuxt-layer-flexoki（v0.2.4 以降）の `nuxt.config.ts` にあり、この Layer を通して取り込む側に合成される。nuxt-layer-flexoki の `nuxt-ui.css` が `:root` の色の変数に `light-dark()` を使っていて、この設定が無いと Vite 8 の CSS の minify（lightningcss）が補助変数を使う形に変換する。補助変数は `body` にしか定義されないため、`:root` の色の変数が無効な値（例: `--ui-bg` が `#fffcf0#100f0f`）になり、背景・文字・リンクに色が付かなくなる。対応ブラウザの下限もこの設定で決まる（`light-dark()` を解釈できるバージョン以降）。
