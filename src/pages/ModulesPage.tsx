import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MODULES, type ModuleItem } from '@/data/idwick';
import { cn } from '@/lib/utils';

type CategoryFilter = 'all' | ModuleItem['category'];
const CATEGORIES: ModuleItem['category'][] = ['Core', 'Auth', 'Provider', 'Security', 'Proxy', 'Ops'];

export function ModulesPage() {
  const { t } = useTranslation();
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MODULES.filter((mod) => {
      if (category !== 'all' && mod.category !== category) return false;
      if (!q) return true;
      return `${mod.name} ${mod.category}`.toLowerCase().includes(q);
    });
  }, [category, query]);

  const resetFilters = () => {
    setCategory('all');
    setQuery('');
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs text-amber-400">{t('modules.eyebrow')}</p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {t('modules.title')}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t('modules.subtitle')}
          </p>
        </div>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {t('modules.countLabel', { count: filtered.length })}
        </span>
      </header>

      <div className="flex flex-col gap-3 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label={t('modules.filterLabel')}
          className="flex flex-wrap items-center gap-1"
        >
          <button
            type="button"
            aria-pressed={category === 'all'}
            onClick={() => setCategory('all')}
            className={cn(
              'rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              category === 'all'
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-muted-foreground hover:text-foreground',
            )}
          >
            {t('common.all')}
          </button>
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                translate="no"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={cn(
                  'rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground',
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <label htmlFor="modules-search" className="sr-only">
            {t('modules.searchLabel')}
          </label>
          <Search
            className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id="modules-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('modules.searchPlaceholder')}
            className="h-9 w-full rounded-md border border-input bg-card ps-9 pe-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div role="status" className="rounded-lg border border-border bg-card p-8 text-center">
          <h2 className="text-base font-semibold text-foreground">{t('modules.emptyTitle')}</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">{t('modules.emptyDescription')}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex h-9 items-center rounded-md border border-border bg-secondary px-3.5 text-xs font-medium text-foreground hover:bg-accent"
          >
            {t('common.resetFilters')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((mod) => (
            <div
              key={mod.name}
              translate="no"
              className="flex items-center justify-between gap-3 bg-card px-4 py-3.5"
            >
              <span className="truncate text-sm font-medium text-foreground">{mod.name}</span>
              <span className="shrink-0 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                {mod.category}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
