import type { Route } from './+types/plugins.$id';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { Link } from 'react-router';
import { useState } from 'react';
import { baseOptions } from '@/lib/layout.shared';
import { localeFromPathname, localePath } from '@/lib/i18n';
import { formatBytes, loadRegistryPlugin, pickLocalized } from '@/lib/registry';
import { appName } from '@/lib/shared';

export async function loader({ params, request }: Route.LoaderArgs) {
  const locale = localeFromPathname(new URL(request.url).pathname);
  const id = params.id ?? '';
  const plugin = await loadRegistryPlugin(id);
  if (!plugin) {
    throw new Response('Plugin not found', { status: 404 });
  }
  return { locale, plugin };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: `Plugin | ${appName}` }];
  const title = pickLocalized(loaderData.plugin.title, loaderData.locale, loaderData.plugin.id);
  return [
    { title: `${title} (${loaderData.plugin.package}) | ${appName}` },
    { name: 'description', content: loaderData.plugin.description },
  ];
}

export default function PluginDetail({ loaderData }: Route.ComponentProps) {
  const { locale, plugin } = loaderData;
  const isZh = locale === 'zh';
  const [copied, setCopied] = useState(false);

  const title = pickLocalized(plugin.title, locale, plugin.id);

  async function copyPackage() {
    try {
      await navigator.clipboard.writeText(plugin.package);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  }

  const caps = plugin.capabilities;
  const capabilityBadges: Array<{ label: string; detail?: string }> = [];
  if (caps.database) capabilityBadges.push({ label: isZh ? '独立数据库 Schema' : 'PostgreSQL schema' });
  if (caps.secrets) capabilityBadges.push({ label: isZh ? '加密密钥' : 'Encrypted secrets' });
  if (caps.storage) capabilityBadges.push({ label: isZh ? '对象存储' : 'Object storage' });
  if (plugin.hasBrowserCode) capabilityBadges.push({ label: isZh ? '包含前端代码' : 'Browser bundle' });
  if (caps.slots?.length) capabilityBadges.push({ label: 'Slots', detail: caps.slots.join(', ') });
  if (caps.pages?.length) capabilityBadges.push({ label: 'Pages', detail: caps.pages.join(', ') });
  if (caps.network?.length) capabilityBadges.push({ label: 'Network', detail: caps.network.join(', ') });
  if (caps.permissions?.length) {
    capabilityBadges.push({ label: 'Permissions', detail: caps.permissions.join(', ') });
  }
  if (caps.hooks?.length) capabilityBadges.push({ label: 'Hooks', detail: caps.hooks.join(', ') });

  return (
    <HomeLayout {...baseOptions(locale)}>
      <main className="max-w-6xl w-full mx-auto px-6 py-10 flex-1">
        <div className="mb-6">
          <Link
            to={localePath(locale, '/plugins')}
            className="text-xs font-mono text-fd-muted-foreground hover:text-fd-primary transition-colors"
          >
            ← {isZh ? '返回插件目录' : 'Back to Plugin Directory'}
          </Link>
        </div>

        {/* Header */}
        <div className="pb-6 mb-8 border-b border-fd-border flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-3xl font-bold tracking-tight text-fd-foreground">{title}</h1>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-fd-muted border border-fd-border text-fd-muted-foreground">
                v{plugin.version}
              </span>
              {plugin.reviewed && (
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-fd-primary/15 border border-fd-primary/30 text-fd-primary">
                  {isZh ? '已审阅' : 'Reviewed'}
                </span>
              )}
            </div>
            <p className="text-sm font-mono text-fd-muted-foreground">{plugin.package}</p>
            <p className="text-sm sm:text-base text-fd-muted-foreground max-w-2xl">
              {plugin.description}
            </p>
          </div>
          <a
            href={plugin.repositoryUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center self-start rounded-lg border border-fd-border bg-fd-card px-4 py-2 text-sm font-medium text-fd-foreground hover:bg-fd-accent transition-colors"
          >
            {isZh ? '查看源码仓库 ↗' : 'Repository ↗'}
          </a>
        </div>

        {/* Active Advisories */}
        {plugin.advisories.length > 0 && (
          <div className="mb-8 space-y-3">
            {plugin.advisories.map((adv) => (
              <div
                key={adv.id}
                className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm"
              >
                <div className="flex items-center gap-2 font-semibold text-fd-foreground">
                  <span className="font-mono text-xs uppercase px-1.5 py-0.5 rounded bg-amber-500/20">
                    {adv.level}
                  </span>
                  <span>{adv.id}</span>
                  <span className="text-xs font-mono text-fd-muted-foreground">
                    ({adv.versions})
                  </span>
                </div>
                <p className="mt-1.5 text-fd-muted-foreground">
                  {pickLocalized(adv.reason, locale, adv.id)}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Two-column layout: README + Sidebar metadata */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <article className="lg:col-span-8 rounded-xl border border-fd-border bg-fd-card p-6 sm:p-8 min-w-0">
            {plugin.readme.html ? (
              <div
                className="pluxum-readme"
                dangerouslySetInnerHTML={{ __html: plugin.readme.html }}
              />
            ) : (
              <p className="text-sm text-fd-muted-foreground">
                {isZh ? '该插件未提供 README。' : 'No README published for this release.'}
              </p>
            )}
          </article>

          <aside className="lg:col-span-4 space-y-4">
            {/* Install box */}
            <div className="rounded-xl border border-fd-border bg-fd-card p-5 space-y-3">
              <h2 className="text-sm font-semibold text-fd-foreground">
                {isZh ? '安装方式' : 'Install in Pluxum'}
              </h2>
              <p className="text-xs text-fd-muted-foreground leading-relaxed">
                {isZh
                  ? '打开管理后台「插件 → 安装插件」，输入以下 npm 包名：'
                  : 'Open Admin → Plugins → Install plugin in your Pluxum instance and enter:'}
              </p>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-fd-border bg-fd-muted px-3 py-2">
                <code className="text-xs font-mono text-fd-foreground truncate">
                  {plugin.package}
                </code>
                <button
                  type="button"
                  onClick={copyPackage}
                  className="text-xs font-mono text-fd-primary hover:underline shrink-0 cursor-pointer"
                >
                  {copied ? (isZh ? '已复制' : 'Copied') : isZh ? '复制' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Capabilities */}
            <div className="rounded-xl border border-fd-border bg-fd-card p-5 space-y-3">
              <h2 className="text-sm font-semibold text-fd-foreground">
                {isZh ? '能力声明' : 'Declared capabilities'}
              </h2>
              {capabilityBadges.length === 0 ? (
                <p className="text-xs text-fd-muted-foreground">
                  {isZh ? '未声明额外敏感能力。' : 'No special capabilities declared.'}
                </p>
              ) : (
                <ul className="space-y-2 text-xs">
                  {capabilityBadges.map((item) => (
                    <li
                      key={item.label}
                      className="rounded-lg border border-fd-border/70 bg-fd-muted/60 px-3 py-2"
                    >
                      <div className="font-medium text-fd-foreground">{item.label}</div>
                      {item.detail && (
                        <div className="mt-0.5 font-mono text-fd-muted-foreground break-all">
                          {item.detail}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Metadata & Versions */}
            <div className="rounded-xl border border-fd-border bg-fd-card p-5 space-y-3 text-xs">
              <h2 className="text-sm font-semibold text-fd-foreground">
                {isZh ? '包信息' : 'Package metadata'}
              </h2>
              <dl className="space-y-2">
                <div className="flex justify-between gap-2">
                  <dt className="text-fd-muted-foreground">Plugin ID</dt>
                  <dd className="font-mono text-fd-foreground">{plugin.id}</dd>
                </div>
                {plugin.engine && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-fd-muted-foreground">Engine</dt>
                    <dd className="font-mono text-fd-foreground">{plugin.engine}</dd>
                  </div>
                )}
                {plugin.publisher && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-fd-muted-foreground">{isZh ? '发布者' : 'Publisher'}</dt>
                    <dd className="font-mono text-fd-foreground">{plugin.publisher}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-2">
                  <dt className="text-fd-muted-foreground">{isZh ? '包大小' : 'Tarball size'}</dt>
                  <dd className="font-mono text-fd-foreground">{formatBytes(plugin.totalBytes)}</dd>
                </div>
              </dl>

              {plugin.versions.length > 0 && (
                <div className="pt-3 border-t border-fd-border space-y-1.5">
                  <div className="font-medium text-fd-foreground">
                    {isZh ? '历史版本' : 'Versions'}
                  </div>
                  {plugin.versions.slice(0, 5).map((v) => (
                    <div key={v.version} className="flex items-center justify-between font-mono">
                      <span className="text-fd-foreground">v{v.version}</span>
                      <span className="text-fd-muted-foreground">
                        {v.reviewed ? (isZh ? '已审阅' : 'reviewed') : 'pending'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </main>
    </HomeLayout>
  );
}
