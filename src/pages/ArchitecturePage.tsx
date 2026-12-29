import { ArrowUpRight, BookOpen, Check, Layers, Shield } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LINKS, SECURITY_INVARIANTS, WORKSPACE_CRATES } from '@/data/idwick';
import { cn } from '@/lib/utils';

export function ArchitecturePage() {
  const { t } = useTranslation();
  const [archTab, setArchTab] = useState<'workspace' | 'security'>('workspace');

  return (
    <div className="space-y-8">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs text-amber-400">{t('architecture.eyebrow')}</p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {t('architecture.title')}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t('architecture.subtitle')}
          </p>
        </div>

        <a
          href={LINKS.docsArchitecture}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 self-start rounded-md border border-border bg-card px-3.5 font-mono text-xs font-medium text-foreground transition-colors hover:bg-secondary sm:self-auto"
        >
          <BookOpen className="size-3.5 text-amber-400" aria-hidden="true" />
          <span>{t('common.docs')}</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </header>

      <div
        role="tablist"
        aria-label={t('architecture.eyebrow')}
        className="inline-flex gap-1 rounded-lg border border-border bg-card p-1"
      >
        {(
          [
            { id: 'workspace', icon: Layers, label: t('architecture.tabs.workspace') },
            { id: 'security', icon: Shield, label: t('architecture.tabs.security') },
          ] as const
        ).map((tab) => {
          const selected = archTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setArchTab(tab.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                selected
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
              )}
            >
              <Icon className="size-3.5" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {archTab === 'workspace' ? (
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {WORKSPACE_CRATES.map((crate) => (
            <article key={crate.key} className="flex flex-col justify-between bg-card p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <code translate="no" className="font-mono text-sm font-semibold text-foreground">
                    {crate.name}
                  </code>
                  <span className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-amber-300">
                    {t(`architecture.layerLabels.${crate.layer}`)}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {t(`architecture.crates.${crate.key}`)}
                </p>
              </div>
              <div
                translate="no"
                className="mt-4 flex flex-wrap gap-1.5 font-mono text-[11px] text-muted-foreground"
              >
                {crate.deps.map((dep) => (
                  <span key={dep} className="rounded border border-border px-1.5 py-0.5">
                    {dep}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {SECURITY_INVARIANTS.map((key) => (
            <article key={key} className="bg-card p-5">
              <div className="flex items-center gap-2">
                <Check className="size-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-foreground">
                  {t(`architecture.security.${key}.title`)}
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t(`architecture.security.${key}.description`)}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
