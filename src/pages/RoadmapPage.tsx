import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LINKS, ROADMAP_MILESTONES } from '@/data/idwick';
import { cn } from '@/lib/utils';

type StatusFilter = 'all' | 'done' | 'active' | 'planned' | 'future';

export function RoadmapPage() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<StatusFilter>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return ROADMAP_MILESTONES;
    return ROADMAP_MILESTONES.filter((item) => item.status === filter);
  }, [filter]);

  return (
    <div className="space-y-8">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs text-amber-400">{t('roadmap.eyebrow')}</p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {t('roadmap.title')}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t('roadmap.subtitle')}
          </p>
        </div>

        <a
          href={LINKS.milestones}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 self-start rounded-md border border-border bg-card px-3.5 font-mono text-xs font-medium text-foreground transition-colors hover:bg-secondary sm:self-auto"
        >
          <span>{t('roadmap.viewMilestones')}</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </header>

      <div
        role="group"
        aria-label={t('roadmapFilters.label')}
        className="flex flex-wrap items-center gap-1.5 border-y border-border py-4"
      >
        {(
          [
            { id: 'all', label: t('common.all') },
            { id: 'done', label: t('roadmap.status.done', { version: 'v0.1–v1.0' }) },
            { id: 'active', label: t('roadmap.status.active') },
            { id: 'planned', label: t('roadmap.status.planned') },
            { id: 'future', label: t('roadmap.status.future') },
          ] as const
        ).map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.id)}
              className={cn(
                'rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:text-foreground',
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div role="status" className="rounded-lg border border-border bg-card p-8 text-center">
          <h2 className="text-base font-semibold text-foreground">
            {t('roadmapFilters.emptyTitle')}
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t('roadmapFilters.emptyDescription')}
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="mt-4 inline-flex h-9 items-center rounded-md border border-border bg-secondary px-3.5 text-xs font-medium text-foreground hover:bg-accent"
          >
            {t('common.resetFilters')}
          </button>
        </div>
      ) : (
        <div className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
          {filtered.map((item) => {
            const statusLabel =
              item.status === 'done'
                ? t('roadmap.status.done', { version: item.releaseTag ?? item.version })
                : t(`roadmap.status.${item.status}`);
            return (
              <div
                key={item.key}
                className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-[100px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6"
              >
                <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
                  <span
                    className={cn(
                      'size-1.5 rounded-full',
                      item.status === 'done' && 'bg-emerald-400',
                      item.status === 'active' && 'bg-amber-400',
                      item.status === 'planned' && 'bg-zinc-500',
                      item.status === 'future' && 'bg-zinc-700',
                    )}
                    aria-hidden="true"
                  />
                  <span translate="no" className="font-semibold text-foreground">
                    {item.version}
                  </span>
                </div>

                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    {t(`roadmap.items.${item.key}.title`)}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {t(`roadmap.items.${item.key}.description`)}
                  </p>
                </div>

                <div className="sm:text-end">
                  {item.releaseUrl ? (
                    <a
                      href={item.releaseUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-emerald-300 hover:underline"
                    >
                      <span>{statusLabel}</span>
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      className={cn(
                        'font-mono text-xs',
                        item.status === 'active' ? 'text-amber-300' : 'text-muted-foreground',
                      )}
                    >
                      {statusLabel}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
