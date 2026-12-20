import type { NavigationMenuItem } from '@nuxt/ui';

// ryuhei373.dev は、ブログ（/ 以下）とノート用アプリ（/notes 以下）の 2 つの Nuxt アプリで配信している。
// どちらもこの Layer のヘッダーを表示するため、リンク先がどちらのアプリのページかを見て、
// リンクの出し方を切り替える
export type SiteApp = 'blog' | 'notes';

// アプリごとの配信パス。ノート用アプリは app.baseURL を /notes/ にしている
const appBasePaths: Record<SiteApp, string> = {
  blog: '/',
  notes: '/notes',
};

interface SiteNavEntry {
  label: string;
  // サイト内の絶対パス（baseURL を含む）
  path: string;
  // ルーティングの対象外のファイル（RSS など）。どちらのアプリからでもページ全体を読み込む
  file?: boolean;
  // ノート用アプリの公開前は出さないリンク。siteShell.showNotes で出す
  notes?: boolean;
}

const siteNavEntries: SiteNavEntry[] = [
  { label: 'Home', path: '/' },
  { label: 'Notes', path: '/notes', notes: true },
  { label: 'Slides', path: '/slides' },
  { label: 'Archive', path: '/archive' },
  { label: 'RSS', path: '/rss.xml', file: true },
];

const navUi = { link: 'px-2 hover:text-secondary' };

function ownerOf(path: string): SiteApp {
  const notesBase = appBasePaths.notes;
  return path === notesBase || path.startsWith(`${notesBase}/`) ? 'notes' : 'blog';
}

/**
 * サイト内の絶対パスを、表示中のアプリから使うリンクの props（to / external）にする。
 *
 * - 表示中のアプリのページ: baseURL を除いたパスを to にし、クライアント側でルーティングする
 * - もう一方のアプリのページ: パスをそのまま to にして external を付ける。
 *   NuxtLink は external の文字列パスに baseURL を付けないため、ページ全体を読み込む通常のリンクになる
 */
export function resolveSiteLink(path: string, currentApp: SiteApp): { to: string; external?: true } {
  const owner = ownerOf(path);
  if (owner !== currentApp) {
    return { to: path, external: true };
  }
  const base = appBasePaths[owner];
  if (base === '/') {
    return { to: path };
  }
  return { to: path.slice(base.length) || '/' };
}

export function useSiteNav() {
  const appConfig = useAppConfig();
  const currentApp = computed(() => appConfig.siteShell.app);

  const items = computed<NavigationMenuItem[]>(() =>
    siteNavEntries
      .filter(entry => !entry.notes || appConfig.siteShell.showNotes)
      .map((entry) => {
        if (entry.file) {
          return { label: entry.label, to: entry.path, external: true };
        }
        const link = resolveSiteLink(entry.path, currentApp.value);
        // ノート用アプリのページはすべて Notes の配下なので、どのページでも Notes を選択中にする
        if (entry.notes && currentApp.value === 'notes') {
          return { label: entry.label, ...link, active: true };
        }
        return { label: entry.label, ...link };
      }),
  );

  // ヘッダーのサイト名のリンク（トップページ）
  const homeLink = computed(() => resolveSiteLink('/', currentApp.value));

  return { items, ui: navUi, homeLink };
}
