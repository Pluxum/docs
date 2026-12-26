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

export function localeFromPathname(pathname: string): Locale {
  if (pathname === '/zh' || pathname.startsWith('/zh/')) return 'zh';
  return 'en';
}

export function localePath(locale: Locale, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === i18n.defaultLanguage) return normalized;
  return normalized === '/' ? `/${locale}` : `/${locale}${normalized}`;
}

export const i18nUI = defineI18nUI(i18n, {
  en: {
    displayName: 'English',
  },
  zh: {
    displayName: '简体中文',
    'Search(search trigger)': '搜索文档',
    'Search(search dialog)': '搜索文档…',
    'No results found(search dialog)': '没有找到相关结果',
    'On this page(table of contents)': '本页目录',
    'No Headings(table of contents)': '无目录',
    'Previous Page(pagination)': '上一页',
    'Next Page(pagination)': '下一页',
    'Language(language switcher)': '语言',
    'Choose a language(language switcher)': '选择语言',
    'Theme(site menu)': '主题',
    'Copy Markdown(page actions)': '复制 Markdown',
    'Copied Markdown(page actions)': '已复制 Markdown',
    'Open(page actions)': '打开',
    'Open in GitHub(page actions)': '在 GitHub 查看',
    'View as Markdown(page actions)': '查看 Markdown 原文',
    'Edit on GitHub(edit page)': '在 GitHub 编辑此页',
    'Last updated on(page footer)': '最后更新于',
    'Page Not Found(404 not found page)': '页面未找到',
    'Back to Home(404 not found page)': '返回首页',
  },
});
