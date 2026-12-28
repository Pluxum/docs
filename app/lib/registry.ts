import type { Locale } from './i18n';
import { linksConfig } from './shared';

export type AdvisoryLevel = 'abandoned' | 'vulnerable' | 'blocked' | 'malicious';
export type LocalizedText = Record<string, string>;

export interface PluginCapabilities {
  database?: boolean;
  secrets?: boolean;
  storage?: boolean;
  network?: readonly string[];
  slots?: readonly string[];
  pages?: readonly string[];
  permissions?: readonly string[];
  hooks?: readonly string[];
}

export interface MarketEntry {
  id: string;
  package: string;
  title: LocalizedText;
  description: string;
  category: string | null;
  version: string;
  engine: string | null;
  publishedAt: string | null;
  repositoryUrl: string;
  reviewed: boolean;
  deprecated: string | null;
  advisory: AdvisoryLevel | null;
}

export interface MarketIndex {
  format: 1;
  generatedAt: string;
  items: MarketEntry[];
}

export interface PublishedAdvisory {
  id: string;
  package: string;
  versions: string;
  level: AdvisoryLevel;
  reason: LocalizedText;
  fixedIn?: string;
  replacement?: string;
  url?: string;
  publishedAt: string;
  affectsCurrent: boolean;
}

export interface MarketPluginDetail extends MarketEntry {
  publisher: string | null;
  capabilities: PluginCapabilities;
  hasBrowserCode: boolean;
  totalBytes: number;
  versions: Array<{
    version: string;
    publishedAt: string | null;
    reviewed: boolean;
    advisory: AdvisoryLevel | null;
  }>;
  advisories: PublishedAdvisory[];
  readme: {
    html: string | null;
    truncated: boolean;
  };
}

const FALLBACK_GUESTBOOK: MarketPluginDetail = {
  id: 'guestbook',
  package: '@pluxum/plugin-guestbook',
  title: {
    en: 'Guestbook',
    'zh-CN': '留言板',
  },
  description:
    'A guestbook module for Pluxum: members leave a line on a page of their own, and the home page shows the latest ones.',
  category: 'social',
  version: '0.1.2',
  engine: '^1.0.0',
  publishedAt: '2026-12-27T01:44:10.308Z',
  repositoryUrl: 'https://github.com/Pluxum/plugin-guestbook',
  reviewed: true,
  deprecated: null,
  advisory: null,
  publisher: 'pluxum',
  capabilities: {
    database: true,
    slots: ['home.sidebar'],
    pages: ['/guestbook'],
  },
  hasBrowserCode: true,
  totalBytes: 18_420,
  versions: [
    {
      version: '0.1.2',
      publishedAt: '2026-12-27T01:44:10.308Z',
      reviewed: true,
      advisory: null,
    },
  ],
  advisories: [],
  readme: {
    html: `<h1>Guestbook for Pluxum</h1>
<p>An example <a href="https://github.com/Pluxum/pluxum">Pluxum</a> module: members leave a line at <code>/guestbook</code>, and the home page shows the latest three. It is small, but uses each part a module can have.</p>
<table>
<thead><tr><th>Part</th><th>Where</th></tr></thead>
<tbody>
<tr><td>Table</td><td><code>src/database.ts</code>, <code>migrations/0000_baseline.sql</code></td></tr>
<tr><td>API</td><td><code>src/index.ts</code>: <code>list</code>, <code>sign</code>, <code>remove</code></td></tr>
<tr><td>Slot</td><td><code>src/web/sidebar.tsx</code>, in <code>home.sidebar</code></td></tr>
<tr><td>Page</td><td><code>src/web/page.tsx</code>, at <code>/guestbook</code></td></tr>
<tr><td>Styles &amp; text</td><td><code>src/style.css</code> (in <code>@layer plugin</code>), <code>locales/</code></td></tr>
</tbody>
</table>
<h2>Install</h2>
<p>In Pluxum, open <strong>Admin → Modules → Add module</strong>. Pick Guestbook from the <a href="https://pluxum.dev/plugins">Module Catalog</a>, or use <strong>Install by package name</strong> and enter <code>@pluxum/plugin-guestbook</code>.</p>
<p>Uninstalling removes the code and keeps the entries. When an account is removed, its entries go too.</p>`,
    truncated: false,
  },
};

export const FALLBACK_INDEX: MarketIndex = {
  format: 1,
  generatedAt: '2026-12-26T00:00:00.000Z',
  items: [
    {
      id: FALLBACK_GUESTBOOK.id,
      package: FALLBACK_GUESTBOOK.package,
      title: FALLBACK_GUESTBOOK.title,
      description: FALLBACK_GUESTBOOK.description,
      category: FALLBACK_GUESTBOOK.category,
      version: FALLBACK_GUESTBOOK.version,
      engine: FALLBACK_GUESTBOOK.engine,
      publishedAt: FALLBACK_GUESTBOOK.publishedAt,
      repositoryUrl: FALLBACK_GUESTBOOK.repositoryUrl,
      reviewed: FALLBACK_GUESTBOOK.reviewed,
      deprecated: FALLBACK_GUESTBOOK.deprecated,
      advisory: FALLBACK_GUESTBOOK.advisory,
    },
  ],
};

const LIVE_CACHE_TTL_MS = 60_000;

let indexCache: Promise<{ index: MarketIndex; live: boolean }> | null = null;
const detailCache = new Map<string, Promise<MarketPluginDetail | null>>();

let liveIndexEntry: { index: MarketIndex; expiresAt: number } | null = null;
let liveIndexInflight: Promise<MarketIndex | null> | null = null;
const livePluginEntries = new Map<string, { plugin: MarketPluginDetail; expiresAt: number }>();
const livePluginInflight = new Map<string, Promise<LivePluginResult>>();

export type LivePluginResult =
  | { status: 'ok'; plugin: MarketPluginDetail }
  | { status: 'not-found' }
  | { status: 'error' };

function envVar(name: string): string | undefined {
  if (typeof process !== 'undefined' && process.env) {
    return process.env[name];
  }
  return undefined;
}

function registryBaseUrl(): string {
  return (envVar('PLUXUM_REGISTRY_URL') ?? linksConfig.registry).replace(/\/+$/, '');
}

async function fetchJson<T>(url: string, timeoutMs = 4_000): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} for ${url}`);
    }
    return (await response.json()) as T;
  } finally {
    clearTimeout(timeout);
  }
}

export function getCachedLiveRegistryIndex(): MarketIndex | null {
  if (liveIndexEntry && liveIndexEntry.expiresAt > Date.now()) {
    return liveIndexEntry.index;
  }
  return null;
}

export async function fetchLiveRegistryIndex(): Promise<MarketIndex | null> {
  const cached = getCachedLiveRegistryIndex();
  if (cached) return cached;

  if (!liveIndexInflight) {
    liveIndexInflight = (async () => {
      try {
        const index = await fetchJson<MarketIndex>(`${registryBaseUrl()}/index.json`, 5_000);
        if (index && Array.isArray(index.items)) {
          liveIndexEntry = { index, expiresAt: Date.now() + LIVE_CACHE_TTL_MS };
          return index;
        }
      } catch {
        // Keep prerendered fallback when offline or registry is temporarily unreachable.
      }
      return null;
    })().finally(() => {
      liveIndexInflight = null;
    });
  }

  return liveIndexInflight;
}

export async function fetchLiveRegistryPlugin(id: string): Promise<LivePluginResult> {
  const cached = livePluginEntries.get(id);
  if (cached && cached.expiresAt > Date.now()) {
    return { status: 'ok', plugin: cached.plugin };
  }

  const inflight = livePluginInflight.get(id);
  if (inflight) return inflight;

  const task = (async (): Promise<LivePluginResult> => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5_000);
    try {
      const response = await fetch(
        `${registryBaseUrl()}/plugins/${encodeURIComponent(id)}.json`,
        {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        },
      );
      if (response.status === 404) {
        return { status: 'not-found' };
      }
      if (!response.ok) {
        return { status: 'error' };
      }
      const plugin = (await response.json()) as MarketPluginDetail;
      if (plugin && typeof plugin.id === 'string') {
        livePluginEntries.set(id, { plugin, expiresAt: Date.now() + LIVE_CACHE_TTL_MS });
        return { status: 'ok', plugin };
      }
      return { status: 'error' };
    } catch {
      return { status: 'error' };
    } finally {
      clearTimeout(timeout);
    }
  })().finally(() => {
    livePluginInflight.delete(id);
  });

  livePluginInflight.set(id, task);
  return task;
}

export async function loadRegistryIndex(): Promise<{ index: MarketIndex; live: boolean }> {
  if (!indexCache) {
    indexCache = (async () => {
      if (envVar('PLUXUM_REGISTRY_OFFLINE') === '1') {
        return { index: FALLBACK_INDEX, live: false };
      }
      try {
        const index = await fetchJson<MarketIndex>(`${registryBaseUrl()}/index.json`);
        if (index && Array.isArray(index.items)) {
          return { index, live: true };
        }
      } catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        console.warn(`[pluxum-docs] Registry fetch unavailable (${reason}); using fallback snapshot.`);
      }
      return { index: FALLBACK_INDEX, live: false };
    })();
  }
  return indexCache;
}

export async function loadRegistryPlugin(id: string): Promise<MarketPluginDetail | null> {
  const cached = detailCache.get(id);
  if (cached) return cached;

  const task = (async () => {
    const { live } = await loadRegistryIndex();
    if (!live) {
      return id === FALLBACK_GUESTBOOK.id ? FALLBACK_GUESTBOOK : null;
    }
    try {
      return await fetchJson<MarketPluginDetail>(
        `${registryBaseUrl()}/plugins/${encodeURIComponent(id)}.json`,
      );
    } catch {
      return id === FALLBACK_GUESTBOOK.id ? FALLBACK_GUESTBOOK : null;
    }
  })();

  detailCache.set(id, task);
  return task;
}

export function pickLocalized(
  text: LocalizedText | undefined,
  locale: Locale,
  fallback: string,
): string {
  if (!text) return fallback;
  if (locale === 'zh') {
    return text['zh-CN'] ?? text.zh ?? text.en ?? Object.values(text)[0] ?? fallback;
  }
  return text.en ?? text['en-US'] ?? Object.values(text)[0] ?? fallback;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
