import { defineI18n } from 'fumadocs-core/i18n';
import { defineI18nUI } from 'fumadocs-ui/i18n';

export const i18n = defineI18n({
  defaultLanguage: 'en',
  languages: ['en', 'zh'],
  hideLocale: 'default-locale',
  fallbackLanguage: 'en',
});

export type Locale = (typeof i18n.languages)[number];

export function resolveLocale(raw?: string): Locale {
  if (raw === 'zh') return 'zh';
  return 'en';
}

export function normalizePathname(pathname: string): string {
  let clean = pathname;
  if (clean.endsWith('/_.data')) {
    clean = clean.slice(0, -'/_.data'.length) || '/';
  } else if (clean.endsWith('.data')) {
    clean = clean.slice(0, -'.data'.length) || '/';
  }
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.replace(/\/+$/, '') || '/';
  }
  return clean;
}

export function localeFromPathname(pathname: string): Locale {
  const clean = normalizePathname(pathname);
  if (clean === '/zh' || clean.startsWith('/zh/')) return 'zh';
  return 'en';
}

export function stripLocaleFromPathname(pathname: string): string {
  const clean = normalizePathname(pathname);
  if (clean === '/zh') return '/';
  if (clean.startsWith('/zh/')) return clean.slice(3) || '/';
  return clean;
}

export function localePath(locale: Locale, path: string): string {
  const raw = path.startsWith('/') ? path : `/${path}`;
  const normalized = raw.length > 1 && raw.endsWith('/') ? raw.replace(/\/+$/, '') : raw;
  if (locale === i18n.defaultLanguage) return normalized;
  return normalized === '/' ? `/${locale}` : `/${locale}${normalized}`;
}

export function switchLocalePath(pathname: string, nextLocale: string): string {
  const targetLocale = resolveLocale(nextLocale);
  const barePath = stripLocaleFromPathname(pathname);
  return localePath(targetLocale, barePath);
}

export const i18nUI = defineI18nUI(i18n, {
  en: {
    displayName: 'English',
  },
  zh: {
    displayName: '简体中文',
    'Ask AI(AI chat button)': '询问 AI',
    'Back to Home(404 not found page)': '返回首页',
    'Choose a language(language switcher)': '选择语言',
    'Close Banner(banner)(aria-label)': '关闭横幅',
    'Close Search(search dialog)(aria-label)': '关闭搜索',
    'Close Sidebar(aria-label)': '关闭侧边栏',
    'Close Sidebar(sidebar)(aria-label)': '关闭侧边栏',
    'Close(image zoom)(aria-label)': '关闭',
    'Collapse Sidebar(sidebar)(aria-label)': '折叠侧边栏',
    'Copied Anchor Link(heading anchor)(aria-label)': '已复制标题链接',
    'Copied Link(accordion)(aria-label)': '已复制链接',
    'Copied Markdown(page actions)': '已复制 Markdown',
    'Copied Text(code block)(aria-label)': '已复制代码',
    'Copy Anchor Link(heading anchor)(aria-label)': '复制标题链接',
    'Copy Link(accordion)(aria-label)': '复制链接',
    'Copy Markdown(page actions)': '复制 Markdown',
    'Copy Text(code block)(aria-label)': '复制代码',
    'Dark(theme switcher)(aria-label)': '深色模式',
    'Default(type table)': '默认值',
    'Edit on GitHub(edit page)': '在 GitHub 编辑此页',
    'Hide Sidebar(sidebar)': '隐藏侧边栏',
    'Image Thumbnails(image zoom)(aria-label)': '图片缩略图',
    'Image Viewer(image zoom)(aria-label)': '图片查看器',
    'Images(image zoom)(aria-label)': '图片列表',
    'Language(language switcher)': '语言',
    'Last updated on(page footer)': '最后更新于',
    'Layout Tab(layout tab trigger)': '文档分区',
    'Light(theme switcher)(aria-label)': '浅色模式',
    'Next Page(pagination)': '下一页',
    'No Headings(table of contents)': '无目录',
    'No results found(search dialog)': '没有找到相关结果',
    'On this page(table of contents)': '本页目录',
    'Open Search(search trigger)(aria-label)': '打开搜索',
    'Open Sidebar(aria-label)': '打开侧边栏',
    'Open Sidebar(sidebar)(aria-label)': '打开侧边栏',
    'Open in ChatGPT(page actions)': '在 ChatGPT 打开',
    'Open in Claude(page actions)': '在 Claude 打开',
    'Open in Cursor(page actions)': '在 Cursor 打开',
    'Open in GitHub(page actions)': '在 GitHub 查看',
    'Open in Scira AI(page actions)': '在 Scira AI 打开',
    'Open(page actions)': '打开',
    'Options(aria-label)': '选项',
    'Page Not Found(404 not found page)': '页面未找到',
    'Parameters(type table)': '参数',
    'Previous Page(pagination)': '上一页',
    'Prop(type table)': '属性',
    'Read {url}, I want to ask questions about it.(page actions)': '阅读 {url}，我想就其中内容提问。',
    'Returns(type table)': '返回值',
    'Search failed(search dialog)': '搜索失败',
    'Search failed, showing results for {query}(search dialog)': '搜索失败，当前显示“{query}”的结果',
    'Search(search dialog)': '搜索文档…',
    'Search(search trigger)': '搜索文档',
    'Show Sidebar(sidebar)': '显示侧边栏',
    'Skip to Content(skip link)': '跳至正文',
    'System(theme switcher)(aria-label)': '跟随系统',
    'Table of Contents(inline table of contents)': '本页目录',
    'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.(404 not found page)':
      '你访问的页面可能已被移除、更名或暂时不可用。',
    'Theme(site menu)': '主题',
    'Toggle Menu(home layout header)(aria-label)': '切换导航菜单',
    'Toggle Theme(theme switcher)(aria-label)': '切换主题',
    'Type(type table)': '类型',
    'View as Markdown(page actions)': '查看 Markdown 原文',
    'Zoom In(image zoom)(aria-label)': '放大',
    'Zoom Out(image zoom)(aria-label)': '缩小',
    'carousel(image zoom)(aria-roledescription)': '轮播',
    'slide(image zoom)(aria-roledescription)': '幻灯片',
    '{index} of {total}(image zoom)': '第 {index} / {total} 张',
  },
});
