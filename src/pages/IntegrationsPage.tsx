import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/CodeBlock';
import { APP_PRESETS, MODULES, type PresetApp, SDK_SNIPPETS, type SdkKey } from '@/data/idwick';
import { cn } from '@/lib/utils';

type PresetModeFilter = 'all' | PresetApp['mode'];
const SDK_KEYS: SdkKey[] = ['typescript', 'python', 'rust', 'oidc'];
const PRESET_MODES: PresetApp['mode'][] = ['OIDC', 'ForwardAuth', 'Native RFC 8252'];

export function IntegrationsPage() {
  const { t } = useTranslation();
  const [sdk, setSdk] = useState<SdkKey>('typescript');
  const [modeFilter, setModeFilter] = useState<PresetModeFilter>('all');
  const [query, setQuery] = useState('');

  const filteredPresets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return APP_PRESETS.filter((preset) => {
      if (modeFilter !== 'all' && preset.mode !== modeFilter) return false;
      if (!q) return true;
      return `${preset.name} ${preset.mode} ${preset.redirectExample}`.toLowerCase().includes(q);
    });
  }, [modeFilter, query]);

  const activeSdk = SDK_SNIPPETS[sdk];

  return (
    <div className="space-y-12">
      <header className="max-w-3xl space-y-2">
        <p className="font-mono text-xs text-amber-400">{t('integrations.eyebrow')}</p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {t('integrations.title')}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t('integrations.subtitle')}
        </p>
      </header>

      {/* Official SDKs */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          {t('integrations.sdkTitle')}
        </h2>

        <div
          role="tablist"
          aria-label={t('integrations.sdkTitle')}
          className="flex flex-wrap gap-1 rounded-lg border border-border bg-card p-1"
        >
          {SDK_KEYS.map((key) => {
            const selected = sdk === key;
            const item = SDK_SNIPPETS[key];
            return (
              <button
                key={key}
                type="button"
                role="tab"
                translate="no"
                aria-selected={selected}
                onClick={() => setSdk(key)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  selected
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                )}
              >
                <span>{item.label}</span>
                <span className="opacity-75">({item.pkg})</span>
              </button>
            );
          })}
        </div>

        <CodeBlock title={`${activeSdk.file} · ${activeSdk.pkg}`} code={activeSdk.code} />
      </section>

      {/* One-Click Homelab Presets */}
      <section className="space-y-4 border-t border-border pt-10">
        <div className="max-w-2xl space-y-1">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            {t('integrations.presetsTitle')}
          </h2>
          <p className="text-sm text-muted-foreground">{t('integrations.presetsSubtitle')}</p>
        </div>

        <div className="flex flex-col gap-3 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label={t('integrations.filterLabel')}
            className="flex flex-wrap items-center gap-1"
          >
            <button
              type="button"
              aria-pressed={modeFilter === 'all'}
              onClick={() => setModeFilter('all')}
              className={cn(
                'rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-colors',
                modeFilter === 'all'
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:text-foreground',
              )}
            >
              {t('common.all')}
            </button>
            {PRESET_MODES.map((mode) => {
              const active = modeFilter === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  translate="no"
                  aria-pressed={active}
                  onClick={() => setModeFilter(mode)}
                  className={cn(
                    'rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-colors',
                    active
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-muted-foreground hover:text-foreground',
                  )}
                >
                  {mode}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:max-w-xs">
            <label htmlFor="preset-search" className="sr-only">
              {t('integrations.searchLabel')}
            </label>
            <Search
              className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              id="preset-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('integrations.searchPlaceholder')}
              className="h-9 w-full rounded-md border border-input bg-card ps-9 pe-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        </div>

        {filteredPresets.length === 0 ? (
          <div role="status" className="rounded-lg border border-border bg-card p-8 text-center">
            <h3 className="text-base font-semibold text-foreground">
              {t('integrations.emptyTitle')}
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {t('integrations.emptyDescription')}
            </p>
            <button
              type="button"
              onClick={() => {
                setModeFilter('all');
                setQuery('');
              }}
              className="mt-4 inline-flex h-9 items-center rounded-md border border-border bg-secondary px-3.5 text-xs font-medium text-foreground hover:bg-accent"
            >
              {t('common.resetFilters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
            {filteredPresets.map((preset) => (
              <div key={preset.id} translate="no" className="space-y-2 bg-card p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-foreground">{preset.name}</span>
                  <span className="rounded border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] text-amber-300">
                    {preset.mode}
                  </span>
                </div>
                <code className="block truncate rounded border border-border bg-background px-2.5 py-1.5 font-mono text-xs text-muted-foreground">
                  {preset.redirectExample}
                </code>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Built-in Modules Summary */}
      <section className="space-y-4 border-t border-border pt-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            {t('modules.title')}
          </h2>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            {t('modules.countLabel', { count: MODULES.length })}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((mod) => (
            <div
              key={mod.name}
              translate="no"
              className="flex items-center justify-between gap-3 bg-card px-4 py-3"
            >
              <span className="truncate text-sm font-medium text-foreground">{mod.name}</span>
              <span className="shrink-0 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                {mod.category}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
