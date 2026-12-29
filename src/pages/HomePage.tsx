import { AlertTriangle, ArrowRight, ArrowUpRight, BookOpen, Code2, LayoutTemplate, Terminal } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { AuthFlowSandbox } from '@/components/AuthFlowSandbox';
import { HeroCommandBar } from '@/components/HeroCommandBar';
import { APP_PRESETS, FEATURE_ORDER, LINKS } from '@/data/idwick';
import { cn } from '@/lib/utils';

export function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-16">
      {/* Hero + Runtime Spec */}
      <section className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
        <div>
          <a
            href={LINKS.releaseV08}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 font-mono text-xs text-amber-300 transition-colors hover:border-amber-400/60"
          >
            <span className="size-1.5 rounded-full bg-amber-400" aria-hidden="true" />
            <span>{t('hero.statusPill')}</span>
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>

          <h1 className="mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.08]">
            {t('hero.title')}
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            <span translate="no" className="font-semibold text-foreground">
              idwick
            </span>{' '}
            {t('hero.subtitle')}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={LINKS.docsQuickstart}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{t('hero.ctaStart')}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={LINKS.docs}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <BookOpen className="size-4 text-amber-400" aria-hidden="true" />
              <span>{t('common.docs')}</span>
              <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
            </a>
            <a
              href={LINKS.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Terminal className="size-4 text-amber-400" aria-hidden="true" />
              <span translate="no">{t('hero.ctaGithub')}</span>
              <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
            </a>
          </div>

          <HeroCommandBar />
        </div>

        {/* Runtime Spec Panel */}
        <div className="space-y-3">
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border bg-secondary/40 px-4 py-2.5">
              <span translate="no" className="font-mono text-xs text-muted-foreground">
                {t('hero.preview.header')}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                {t('hero.preview.status')}
              </span>
            </div>

            <dl className="divide-y divide-border font-mono text-xs">
              {[
                { label: t('hero.preview.memoryLabel'), value: t('hero.preview.memoryValue'), accent: true },
                { label: t('hero.preview.signingLabel'), value: t('hero.preview.signingValue') },
                { label: t('hero.preview.flowLabel'), value: t('hero.preview.flowValue') },
                { label: t('hero.preview.storageLabel'), value: t('hero.preview.storageValue') },
                { label: t('hero.preview.uiLabel'), value: t('hero.preview.uiValue') },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-4 px-4 py-3">
                  <dt className="text-muted-foreground">{row.label}</dt>
                  <dd
                    translate="no"
                    className={cn(
                      'text-end font-medium tabular-nums',
                      row.accent ? 'text-amber-300' : 'text-foreground',
                    )}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3.5 py-3 text-xs leading-relaxed text-amber-200">
            <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-amber-400" aria-hidden="true" />
            <p>{t('hero.wipNotice')}</p>
          </div>
        </div>
      </section>

      {/* Interactive OIDC Protocol & UI Sandbox */}
      <AuthFlowSandbox />

      {/* Works with your stack (Presets + SDKs) */}
      <section className="space-y-5 border-t border-border pt-12">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-1.5">
            <p className="font-mono text-xs text-amber-400">{t('ecosystem.eyebrow')}</p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              {t('ecosystem.title')}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t('ecosystem.subtitle')}
            </p>
          </div>
          <Link
            to="/integrations"
            className="inline-flex items-center gap-1 self-start font-mono text-xs text-amber-300 hover:underline sm:self-auto"
          >
            <span>{t('ecosystem.viewAll')}</span>
            <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <div
          translate="no"
          className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4"
        >
          {APP_PRESETS.map((preset) => (
            <div key={preset.id} className="flex items-center justify-between gap-2 bg-card px-4 py-3.5">
              <span className="truncate text-sm font-medium text-foreground">{preset.name}</span>
              <span className="shrink-0 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                {preset.mode}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Headless API vs Bundled UI Split */}
      <section className="space-y-5 border-t border-border pt-12">
        <div className="max-w-2xl space-y-1.5">
          <p className="font-mono text-xs text-amber-400">{t('modes.eyebrow')}</p>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            {t('modes.title')}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t('modes.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
          <article className="bg-card p-6">
            <div className="flex items-center gap-2">
              <Code2 className="size-4 text-amber-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-foreground">{t('modes.headlessTitle')}</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t('modes.headlessDesc')}
            </p>
          </article>
          <article className="bg-card p-6">
            <div className="flex items-center gap-2">
              <LayoutTemplate className="size-4 text-emerald-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-foreground">{t('modes.uiTitle')}</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t('modes.uiDesc')}
            </p>
          </article>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="space-y-6 border-t border-border pt-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-1.5">
            <p className="font-mono text-xs text-amber-400">{t('features.eyebrow')}</p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              {t('features.title')}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t('features.subtitle')}
            </p>
          </div>
          <Link
            to="/compare"
            className="inline-flex items-center gap-1 self-start font-mono text-xs text-amber-300 hover:underline sm:self-auto"
          >
            <span>{t('nav.compare')}</span>
            <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {FEATURE_ORDER.map((key, idx) => (
            <article key={key} className="bg-card p-5">
              <span className="font-mono text-xs text-amber-400 tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 text-sm font-semibold text-foreground">
                {t(`features.items.${key}.title`)}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {t(`features.items.${key}.description`)}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Open Source CTA */}
      <section className="border-t border-border pt-12">
        <div className="flex flex-col justify-between gap-6 rounded-lg border border-border bg-card p-6 sm:flex-row sm:items-center">
          <div className="max-w-xl space-y-1.5">
            <p className="font-mono text-xs text-amber-400">{t('cta.eyebrow')}</p>
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              {t('cta.title')}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{t('cta.description')}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={LINKS.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-amber-300"
            >
              <span translate="no">{t('cta.star')}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <Link
              to="/security"
              className="inline-flex h-9 items-center rounded-md border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
            >
              {t('nav.security')}
            </Link>
            <Link
              to="/roadmap"
              className="inline-flex h-9 items-center rounded-md border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
            >
              {t('nav.roadmap')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
