import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import type { ReactElement } from 'react';
import { ImageResponse } from 'takumi-js/response';
import type { ImageResponseOptions } from 'takumi-js/response';
import type { Locale } from './i18n';
import { appName } from './shared';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

// Pluxum Nord Dark palette (mirrors app/app.css .dark and pluxum/plugins/media/src/og/card.ts)
const COLOR = {
  page: '#2E3440',
  sunken: '#272C36',
  panel: '#3B4252',
  control: '#434C5E',
  border: '#4C566A',
  accent: '#88C0D0',
  accentMid: '#81A1C1',
  accentDeep: '#5E81AC',
  textStrong: '#ECEFF4',
  text: '#D8DEE9',
  textMuted: '#B8C2D1',
  textFaint: '#9AA4B2',
} as const;

// Official Pluxum circular brand mark (from public/brand/lockup-on-dark.svg)
const PLUXUM_MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none"><rect width="128" height="128" rx="64" fill="#ECEFF4"/><rect x="30.875" y="37.75" width="66.25" height="11.25" rx="5.625" fill="url(#a)"/><rect x="45.25" y="58.375" width="42.5" height="11.25" rx="5.625" fill="url(#b)" fill-opacity="0.95"/><rect x="45.25" y="79" width="27.5" height="11.25" rx="5.625" fill="url(#c)" fill-opacity="0.9"/><defs><linearGradient id="a" x1="30.875" y1="0" x2="97.125" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#3B4252"/><stop offset="1" stop-color="#5E81AC"/></linearGradient><linearGradient id="b" x1="45.25" y1="0" x2="87.75" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#5E81AC"/><stop offset="1" stop-color="#81A1C1"/></linearGradient><linearGradient id="c" x1="45.25" y1="0" x2="72.75" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#81A1C1"/><stop offset="1" stop-color="#88C0D0"/></linearGradient></defs></svg>`;
const PLUXUM_MARK_SRC = `data:image/svg+xml;base64,${Buffer.from(PLUXUM_MARK_SVG).toString('base64')}`;

const FONT_SANS = '"IBM Plex Sans", "Noto Sans SC", sans-serif';
const FONT_MONO = '"JetBrains Mono", "Noto Sans SC", monospace';

type FontsOption = NonNullable<ImageResponseOptions['fonts']>;
type FontEntry = Awaited<FontsOption>[number];

const require = createRequire(import.meta.url);

function parseUnicodeRange(raw: string): [number, number][] {
  const ranges: [number, number][] = [];
  for (const part of raw.split(',')) {
    const token = part.trim().replace(/^U\+/i, '');
    if (!token) continue;
    if (token.includes('-')) {
      const [startHex, endHex] = token.split('-');
      const start = Number.parseInt(startHex, 16);
      const end = Number.parseInt(endHex, 16);
      if (!Number.isNaN(start) && !Number.isNaN(end)) {
        ranges.push([start, end]);
      }
    } else if (token.includes('?')) {
      const start = Number.parseInt(token.replaceAll('?', '0'), 16);
      const end = Number.parseInt(token.replaceAll('?', 'F'), 16);
      if (!Number.isNaN(start) && !Number.isNaN(end)) {
        ranges.push([start, end]);
      }
    } else {
      const cp = Number.parseInt(token, 16);
      if (!Number.isNaN(cp)) {
        ranges.push([cp, cp]);
      }
    }
  }
  return ranges;
}

async function parseFontsourceCss(specifier: string, familyName: string): Promise<FontEntry[]> {
  const cssPath = require.resolve(specifier);
  const cssDir = dirname(cssPath);
  const css = await readFile(cssPath, 'utf8');
  const entries: FontEntry[] = [];

  for (const match of css.matchAll(/@font-face\s*\{([^}]+)\}/g)) {
    const body = match[1];
    const urlMatch = /url\(([^)]+\.woff2)\)/.exec(body);
    if (!urlMatch) continue;

    const relUrl = urlMatch[1].replace(/^['"]|['"]$/g, '');
    const filePath = resolve(cssDir, relUrl);
    const weightRaw = /font-weight:\s*([^;]+)/.exec(body)?.[1]?.trim();
    const weight = weightRaw && /^\d+$/.test(weightRaw) ? Number(weightRaw) : undefined;
    const style = /font-style:\s*([^;]+)/.exec(body)?.[1]?.trim() ?? 'normal';
    const rangeRaw = /unicode-range:\s*([^;]+)/.exec(body)?.[1]?.trim();
    const unicodeRange = rangeRaw ? parseUnicodeRange(rangeRaw) : undefined;

    entries.push({
      key: `${familyName}:${weight ?? 'var'}:${style}:${relUrl}`,
      name: familyName,
      ...(weight !== undefined ? { weight } : {}),
      style,
      ...(unicodeRange && unicodeRange.length > 0 ? { unicodeRange } : {}),
      data: () => readFile(filePath),
    });
  }

  return entries;
}

let cachedFontsPromise: Promise<FontEntry[]> | undefined;

export function loadOgFonts(): Promise<FontEntry[]> {
  cachedFontsPromise ??= Promise.all([
    parseFontsourceCss('@fontsource/ibm-plex-sans/400.css', 'IBM Plex Sans'),
    parseFontsourceCss('@fontsource/ibm-plex-sans/500.css', 'IBM Plex Sans'),
    parseFontsourceCss('@fontsource/ibm-plex-sans/600.css', 'IBM Plex Sans'),
    parseFontsourceCss('@fontsource/ibm-plex-sans/700.css', 'IBM Plex Sans'),
    parseFontsourceCss('@fontsource-variable/noto-sans-sc/index.css', 'Noto Sans SC'),
    parseFontsourceCss('@fontsource/jetbrains-mono/400.css', 'JetBrains Mono'),
    parseFontsourceCss('@fontsource/jetbrains-mono/500.css', 'JetBrains Mono'),
  ]).then((groups) => groups.flat());
  return cachedFontsPromise;
}

export interface PluxumOgCardProps {
  title: string;
  description?: string;
  /** Top-right section badge, e.g. "Guide" / "自托管指南" / "Module SDK" */
  badge?: string;
  /** Header suffix beside the Pluxum wordmark, e.g. "Docs" / "文档" */
  areaLabel?: string;
  /** URL path shown in the bottom-left monospace breadcrumb, e.g. "/zh/docs/guide/storage" */
  routePath?: string;
  /** Optional footer metadata on the bottom-right */
  footerMeta?: string;
  locale?: Locale;
}

function computeTitleSize(title: string): number {
  // Estimate visual width: CJK wide glyphs count ~1.8, ASCII ~1
  let weight = 0;
  for (const ch of title) {
    weight += ch.charCodeAt(0) > 0x2e80 ? 1.75 : 1;
  }
  if (weight > 34) return 50;
  if (weight > 26) return 56;
  return 62;
}

export function PluxumOgCard({
  title,
  description,
  badge,
  areaLabel,
  routePath,
  footerMeta,
  locale = 'en',
}: PluxumOgCardProps): ReactElement {
  const isZh = locale === 'zh';
  const resolvedArea = areaLabel ?? (isZh ? '文档' : 'Docs');
  const resolvedFooterMeta =
    footerMeta ?? (isZh ? '模块化自托管论坛' : 'Modular Self-Hosted Forum');
  const titleFontSize = computeTitleSize(title);
  const normalizedPath = routePath && routePath !== '/' ? routePath : '';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        backgroundColor: COLOR.page,
        backgroundImage: [
          'radial-gradient(circle at 92% 10%, rgba(136, 192, 208, 0.14) 0%, rgba(94, 129, 172, 0.06) 34%, rgba(46, 52, 64, 0) 64%)',
          'radial-gradient(circle at 6% 96%, rgba(39, 44, 54, 0.7) 0%, rgba(46, 52, 64, 0) 50%)',
        ].join(', '),
        color: COLOR.textStrong,
        fontFamily: FONT_SANS,
        position: 'relative',
        padding: '56px 72px 58px',
        overflow: 'hidden',
      }}
    >
      {/* Subtle architectural frame lines matching Pluxum's 2px square-corner UI */}
      <div
        style={{
          position: 'absolute',
          top: 24,
          right: 24,
          bottom: 30,
          left: 24,
          border: `1px solid rgba(76, 86, 106, 0.45)`,
          borderRadius: 2,
          display: 'flex',
        }}
      />

      {/* Top-left & bottom-right corner accent ticks */}
      <div
        style={{
          position: 'absolute',
          top: 24,
          left: 24,
          width: 24,
          height: 2,
          backgroundColor: COLOR.accent,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 24,
          left: 24,
          width: 2,
          height: 24,
          backgroundColor: COLOR.accent,
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 24,
          bottom: 30,
          width: 24,
          height: 2,
          backgroundColor: COLOR.accentDeep,
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 24,
          bottom: 30,
          width: 2,
          height: 24,
          backgroundColor: COLOR.accentDeep,
        }}
      />

      {/* Header bar: Brand lockup + section badge */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <img
            src={PLUXUM_MARK_SRC}
            width={48}
            height={48}
            style={{ width: 48, height: 48 }}
          />
          <span
            style={{
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: COLOR.textStrong,
            }}
          >
            {appName}
          </span>
          {resolvedArea && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 1,
                  height: 22,
                  backgroundColor: COLOR.border,
                }}
              />
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 22,
                  fontWeight: 500,
                  color: COLOR.accent,
                }}
              >
                {resolvedArea}
              </span>
            </div>
          )}
        </div>

        {badge && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              padding: '8px 18px',
              backgroundColor: COLOR.panel,
              border: `1px solid ${COLOR.border}`,
              borderRadius: 2,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 1,
                backgroundColor: COLOR.accent,
              }}
            />
            <span
              style={{
                fontSize: 21,
                fontWeight: 500,
                color: COLOR.text,
              }}
            >
              {badge}
            </span>
          </div>
        )}
      </div>

      {/* Main title & description */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          flexGrow: 1,
          gap: 22,
          paddingTop: 12,
          paddingBottom: 16,
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: titleFontSize,
            fontWeight: 700,
            lineHeight: 1.22,
            letterSpacing: '-0.025em',
            color: COLOR.textStrong,
            maxWidth: 1020,
            lineClamp: 2,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {title}
        </div>

        {description && (
          <div
            style={{
              display: 'flex',
              fontSize: 28,
              fontWeight: 400,
              lineHeight: 1.52,
              color: COLOR.textMuted,
              maxWidth: 1020,
              lineClamp: 2,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {description}
          </div>
        )}
      </div>

      {/* Footer bar: route breadcrumb + tagline */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
          paddingTop: 22,
          borderTop: `1px solid ${COLOR.border}`,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            fontFamily: FONT_MONO,
            fontSize: 21,
            fontWeight: 500,
            overflow: 'hidden',
          }}
        >
          <span style={{ color: COLOR.accent }}>pluxum.dev</span>
          {normalizedPath && (
            <span style={{ color: COLOR.textFaint }}>{normalizedPath}</span>
          )}
        </div>

        <span
          style={{
            fontSize: 20,
            fontWeight: 500,
            color: COLOR.textFaint,
            flexShrink: 0,
          }}
        >
          {resolvedFooterMeta}
        </span>
      </div>

      {/* Signature Pluxum Nord bottom gradient bar (same as pluxum forum thread cards) */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 8,
          backgroundImage: `linear-gradient(90deg, ${COLOR.accentDeep}, ${COLOR.accentMid}, ${COLOR.accent})`,
        }}
      />
    </div>
  );
}

export function generatePluxumOGImage(
  props: PluxumOgCardProps,
  options?: { headers?: HeadersInit; quality?: number },
): ImageResponse {
  return new ImageResponse(<PluxumOgCard {...props} />, {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    format: 'webp',
    dithering: 'floyd-steinberg',
    fonts: loadOgFonts(),
    lang: props.locale === 'zh' ? 'zh-CN' : 'en',
    headers: options?.headers,
    ...(options?.quality !== undefined ? { quality: options.quality } : {}),
  });
}
