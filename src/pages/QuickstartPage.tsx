import { AlertTriangle, ArrowUpRight, BookOpen, Database, KeyRound, Shield, Terminal } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/CodeBlock';
import { CODE_SNIPPETS, type ConfigTabKey, LINKS } from '@/data/idwick';
import { cn } from '@/lib/utils';

const CONFIG_TABS: ConfigTabKey[] = ['sqlite', 'compose', 'config', 'caddy', 'discovery', 'cli'];

export function QuickstartPage() {
  const { t } = useTranslation();
  const [configTab, setConfigTab] = useState<ConfigTabKey>('sqlite');
  const activeSnippet = CODE_SNIPPETS[configTab];

  return (
    <div className="space-y-8">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs text-amber-400">{t('config.eyebrow')}</p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {t('config.title')}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t('config.subtitle')}
          </p>
        </div>

        <a
          href={LINKS.docsQuickstart}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 self-start rounded-md border border-border bg-card px-3.5 font-mono text-xs font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:self-auto"
        >
          <BookOpen className="size-3.5 text-amber-400" aria-hidden="true" />
          <span>{t('config.fullDocsCta')}</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </header>

      <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-200">
        <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-400" aria-hidden="true" />
        <p>{t('config.secretsNotice')}</p>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
        <div className="min-w-0 space-y-3">
          <div
            role="tablist"
            aria-label={t('config.eyebrow')}
            className="flex flex-wrap gap-1 rounded-lg border border-border bg-card p-1"
          >
            {CONFIG_TABS.map((key) => {
              const selected = configTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setConfigTab(key)}
                  className={cn(
                    'rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    selected
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                  )}
                >
                  {t(`config.tabs.${key}`)}
                </button>
              );
            })}
          </div>

          <CodeBlock
            title={activeSnippet.file}
            code={activeSnippet.code}
            preClassName="lg:min-h-[420px]"
          />
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border">
          {[
            { key: 'db', icon: Database },
            { key: 'proxy', icon: Shield },
            { key: 'keys', icon: KeyRound },
            { key: 'sandbox', icon: Terminal },
          ].map(({ key, icon: Icon }) => (
            <article key={key} className="bg-card p-5">
              <div className="flex items-center gap-2">
                <Icon className="size-4 text-amber-400" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-foreground">
                  {t(`config.pillars.${key}.title`)}
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t(`config.pillars.${key}.description`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
