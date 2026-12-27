import type { AdvisoryLevel } from '@/lib/registry';

export function advisoryBadge(level: AdvisoryLevel, isZh: boolean) {
  const map: Record<AdvisoryLevel, { label: string; cls: string }> = {
    abandoned: {
      label: isZh ? '已停止维护' : 'Abandoned',
      cls: 'bg-fd-muted text-fd-muted-foreground border-fd-border',
    },
    vulnerable: {
      label: isZh ? '含已知漏洞' : 'Vulnerable',
      cls: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30',
    },
    blocked: {
      label: isZh ? '已拦截' : 'Blocked',
      cls: 'bg-red-500/15 text-red-600 dark:text-red-300 border-red-500/30',
    },
    malicious: {
      label: isZh ? '恶意召回' : 'Malicious',
      cls: 'bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/40',
    },
  };
  return map[level];
}
