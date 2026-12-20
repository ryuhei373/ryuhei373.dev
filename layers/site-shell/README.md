# site-shell layer

ryuhei373.dev の外枠（テーマ・ヘッダー・フッター・ナビ）をまとめた Nuxt Layer。

ryuhei373.dev は、ブログ（このリポジトリ、`/` 以下）とノート用アプリ（`/notes` 以下）の 2 つの Nuxt アプリで配信している。2 つのアプリがこの Layer を取り込み、同じヘッダー・フッター・配色を表示する。2 つは別々のアプリなので、アプリをまたぐ移動はページ全体の読み込みになる。

ブログからは、Nuxt 4 が `layers/*` を自動で extends するため、`nuxt.config.ts` への追記は不要。

## 中身

| ファイル | 役割 |
|---|---|
| `nuxt.config.ts` | `@nuxt/ui` の登録、CSS の読み込み、カラーモード・CSS のビルドターゲット・アイコンの設定 |
| `app/app.config.ts` | Nuxt UI のテーマ上書き（配色・コンテナ幅・prose など）と、ナビの設定（`siteShell`） |
| `app/assets/css/main.css` | Tailwind CSS と Nuxt UI の読み込み、flexoki の light/dark の割り当て、文字の設定 |
| `app/assets/css/initialize.css` | flexoki のカラースケール（`@theme`） |
| `app/components/SiteShell.vue` | ページ全体の外枠（ヘッダー + 本文幅のコンテナ + フッター） |
| `app/components/AppHeader.vue` | ヘッダー（サイト名・ナビ・ダークモード切り替え） |
| `app/components/AppMobileNav.vue` | 幅の狭い画面でヘッダーの下に出すナビ |
| `app/components/AppFooter.vue` | フッター |
| `app/components/DarkModeToggleSwitch.vue` | ダークモード切り替え |
| `app/composables/useSiteNav.ts` | ナビの項目と、リンク先のアプリに合わせたリンクの出し分け |

## 取り込む側が用意するもの

### 依存パッケージ

Layer の `nuxt.config.ts` で宣言した modules と CSS は取り込む側に合成されるが、パッケージ自体は取り込む側の依存に入れる。

- `nuxt`
- `@nuxt/ui`
- `tailwindcss`（`app/assets/css/main.css` の `@import "tailwindcss"` を取り込む側の `node_modules` から解決する。ブログは pnpm の `shamefullyHoist` で `@nuxt/ui` の依存が巻き上げられているため、直接の依存に書いていない）
- `@iconify-json/ph`、`@iconify-json/ri`（ダークモード切り替えとフッターのアイコン）

### 設定

`nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  // main の最新を取り込む。ビルドのたびに取得される
  extends: ['github:ryuhei373/ryuhei373.dev/layers/site-shell'],
  app: {
    baseURL: '/notes/',
    head: { htmlAttrs: { lang: 'ja' } },
  },
});
```

`app/app.config.ts`:

```ts
export default defineAppConfig({
  siteShell: {
    // 取り込む側のアプリ（'blog' か 'notes'）
    app: 'notes',
  },
});
```

| キー | 既定値 | 説明 |
|---|---|---|
| `siteShell.app` | `'blog'` | 取り込む側のアプリ。ナビのリンクを出し分けるのに使う |
| `siteShell.showNotes` | `false` | ナビに Notes を出す |

`lang` などの `<html>` の属性、SEO・OG 画像・RSS の設定は Layer に含めていない。取り込む側で設定する。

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

外枠の一部だけを使うときは、`AppHeader`・`AppMobileNav`・`AppFooter` を直接置く（ブログのエラーページはこの形）。

## ナビのリンクの出し分け

ナビの項目は `app/composables/useSiteNav.ts` に、サイト内の絶対パス（`/`、`/notes`、`/slides` など）で書く。`/notes` 以下はノート用アプリ、それ以外はブログのページとして扱い、`siteShell.app` と比べてリンクの出し方を決める。

| リンク先 | 出し方 |
|---|---|
| 表示中のアプリのページ | baseURL を除いたパスを `to` にする。クライアント側でルーティングし、ページを表示中なら選択表示になる |
| もう一方のアプリのページ | パスをそのまま `to` にして `external` を付ける。NuxtLink は baseURL を付けず、ページ全体を読み込む通常のリンクになる |
| RSS（`/rss.xml`） | どちらのアプリからでも `external` |

ノート用アプリのページはすべて Notes の配下なので、ノート用アプリでは Notes を常に選択表示にする。

ヘッダーのサイト名のリンク（トップページ）も同じ規則で出し分ける。ノート用アプリでは、`UHeader` の `to` に `/` を渡すと baseURL が付いて `/notes/` になるため、`left` スロットで `external` のリンクに差し替えている。

## Tailwind CSS のクラスの検出

リモートの Layer は、取り込む側の `node_modules/.c12/<名前>_<ハッシュ>/` に展開される。Tailwind CSS v4 は `node_modules` を自動では走査しないが、Nuxt UI のモジュールが全 Layer の `app/` を `@source` に加えるため、この Layer のコンポーネントで使うクラスも取り込む側の CSS に出力される。Layer の CSS に `@source` を書く必要はない。
