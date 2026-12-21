import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Check,
  Database,
  KeyRound,
  Layers,
  Shield,
  Terminal,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/CodeBlock';
import { FeatureBentoGrid } from '@/components/FeatureBentoGrid';
import { HeroCommandBar } from '@/components/HeroCommandBar';
import { ModulesGrid } from '@/components/ModulesGrid';
import { Navbar } from '@/components/Navbar';
import TopoBackground from '@/components/kokonutui/topo-background';
import {
  CODE_SNIPPETS,
  type ConfigTabKey,
  LINKS,
  ROADMAP_MILESTONES,
  SECURITY_INVARIANTS,
  WORKSPACE_CRATES,
} from '@/data/idwick';
import { normalizeLanguage } from '@/i18n';
import { cn } from '@/lib/utils';

const CONFIG_TABS: ConfigTabKey[] = ['config', 'compose', 'caddy', 'discovery', 'cli'];

export function App() {
  const { t, i18n } = useTranslation();
  const [configTab, setConfigTab] = useState<ConfigTabKey>('config');
  const [archTab, setArchTab] = useState<'workspace' | 'security'>('workspace');

  useEffect(() => {
    const lang = normalizeLanguage(i18n.resolvedLanguage);
    document.documentElement.lang = lang;
    document.title = t('meta.title');
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));
  }, [i18n.resolvedLanguage, t]);

  const activeSnippet = CODE_SNIPPETS[configTab];

  return (
    <div className="relative min-h-dvh bg-background text-foreground">
      <TopoBackground
        className="pointer-events-none fixed inset-0 z-0 bg-transparent opacity-35"
        labels={false}
        interactive={false}
      >
        {null}
      </TopoBackground>
      <Navbar />

      <main id="main-content" className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="pb-16 pt-12 sm:pb-24 sm:pt-16">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
            <div>
              <a
                href={LINKS.releaseV06}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/[0.08] px-3 py-1 font-mono text-xs text-amber-300 transition-colors hover:border-amber-400/50 hover:bg-amber-500/[0.12]"
              >
                <span className="size-1.5 rounded-full bg-amber-400" aria-hidden="true" />
                <span>{t('hero.statusPill')}</span>
                <ArrowUpRight className="size-3 text-amber-300/80" aria-hidden="true" />
              </a>

              <h1 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.08]">
                {t('hero.title')}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[17px]">
                <span translate="no" className="font-semibold text-foreground">
                  idwick
                </span>{' '}
                {t('hero.subtitle')}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#config"
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-amber-400 px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>{t('hero.ctaStart')}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={LINKS.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 text-sm font-medium text-emerald-300 transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>{t('hero.ctaDemo')}</span>
                  <ArrowUpRight className="size-3.5 text-emerald-300/80" aria-hidden="true" />
                </a>
                <a
                  href={LINKS.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-4 text-sm font-medium text-foreground transition-colors hover:border-white/[0.22] hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Terminal className="size-4 text-amber-400" aria-hidden="true" />
                  <span>{t('hero.ctaGithub')}</span>
                  <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
                </a>
              </div>

              <HeroCommandBar />
            </div>

            {/* Runtime spec panel */}
            <div className="space-y-3">
              <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0c0d12]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
                  <span translate="no" className="font-mono text-xs text-muted-foreground">
                    {t('hero.preview.header')}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    {t('hero.preview.status')}
                  </span>
                </div>

                <dl className="divide-y divide-white/[0.06] font-mono text-xs">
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
                          'text-right font-medium tabular-nums',
                          row.accent ? 'text-amber-300' : 'text-foreground',
                        )}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/[0.05] px-3.5 py-3 text-xs leading-relaxed text-amber-200/85">
                <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-amber-400" aria-hidden="true" />
                <p>{t('hero.wipNotice')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features: Better Auth-style numbered hairline bento grid */}
        <section id="features" className="scroll-mt-24 border-t border-white/[0.07] py-16 sm:py-20">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs text-amber-400/90">{t('features.eyebrow')}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {t('features.title')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t('features.subtitle')}
            </p>
          </div>

          <FeatureBentoGrid />
        </section>

        {/* Declarative Config & Deploy */}
        <section id="config" className="scroll-mt-24 border-t border-white/[0.07] py-16 sm:py-20">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs text-amber-400/90">{t('config.eyebrow')}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {t('config.title')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t('config.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
            <div className="min-w-0 space-y-3">
              <div
                role="tablist"
                aria-label={t('config.eyebrow')}
                className="flex flex-wrap gap-1 rounded-xl border border-white/[0.08] bg-white/[0.02] p-1"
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
                        'rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        selected
                          ? 'bg-amber-400 text-zinc-950'
                          : 'text-muted-foreground hover:bg-white/[0.05] hover:text-foreground',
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
                preClassName="lg:min-h-[460px]"
              />
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08]">
              {[
                { key: 'db', icon: Database },
                { key: 'proxy', icon: Shield },
                { key: 'keys', icon: KeyRound },
                { key: 'sandbox', icon: Terminal },
              ].map(({ key, icon: Icon }) => (
                <div key={key} className="bg-[#0c0d12] p-5">
                  <div className="flex items-center gap-2.5">
                    <Icon className="size-4 text-amber-400" aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-foreground">
                      {t(`config.pillars.${key}.title`)}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t(`config.pillars.${key}.description`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Modules Grid */}
        <section id="modules" className="scroll-mt-24 border-t border-white/[0.07] py-16 sm:py-20">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs text-amber-400/90">{t('modules.eyebrow')}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {t('modules.title')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t('modules.subtitle')}
            </p>
          </div>

          <ModulesGrid />
        </section>

        {/* Architecture & Security Rules */}
        <section id="architecture" className="scroll-mt-24 border-t border-white/[0.07] py-16 sm:py-20">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-amber-400/90">{t('architecture.eyebrow')}</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t('architecture.title')}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t('architecture.subtitle')}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={t('architecture.eyebrow')}
              className="inline-flex shrink-0 gap-1 rounded-xl border border-white/[0.08] bg-white/[0.02] p-1"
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
                      'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      selected
                        ? 'bg-amber-400 text-zinc-950'
                        : 'text-muted-foreground hover:bg-white/[0.05] hover:text-foreground',
                    )}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {archTab === 'workspace' ? (
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
              {WORKSPACE_CRATES.map((crate) => (
                <div key={crate.key} className="flex flex-col justify-between bg-[#0c0d12] p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <code translate="no" className="font-mono text-sm font-semibold text-foreground">
                        {crate.name}
                      </code>
                      <span className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-amber-300/90">
                        {t(`architecture.layerLabels.${crate.layer}`)}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {t(`architecture.crates.${crate.key}`)}
                    </p>
                  </div>
                  <div translate="no" className="mt-4 flex flex-wrap gap-1.5 font-mono text-[10px] text-zinc-400">
                    {crate.deps.map((dep) => (
                      <span
                        key={dep}
                        className="rounded border border-white/[0.07] bg-white/[0.02] px-1.5 py-0.5"
                      >
                        {dep}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
              {SECURITY_INVARIANTS.map((key) => (
                <div key={key} className="bg-[#0c0d12] p-5">
                  <div className="flex items-center gap-2">
                    <Check className="size-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-foreground">
                      {t(`architecture.security.${key}.title`)}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t(`architecture.security.${key}.description`)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Roadmap */}
        <section id="roadmap" className="scroll-mt-24 border-t border-white/[0.07] py-16 sm:py-20">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-amber-400/90">{t('roadmap.eyebrow')}</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t('roadmap.title')}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t('roadmap.subtitle')}
              </p>
            </div>
            <a
              href={LINKS.milestones}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 self-start font-mono text-xs text-muted-foreground transition-colors hover:text-foreground sm:self-auto"
            >
              <span>{t('roadmap.viewMilestones')}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c0d12]">
            {ROADMAP_MILESTONES.map((item) => {
              const statusLabel =
                item.status === 'done'
                  ? t('roadmap.status.done', { version: item.releaseTag ?? item.version })
                  : t(`roadmap.status.${item.status}`);
              return (
                <div
                  key={item.key}
                  className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6"
                >
                  <div className="flex items-center gap-2 font-mono text-xs">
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
                    <h3 className="text-sm font-semibold text-foreground">
                      {t(`roadmap.items.${item.key}.title`)}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {t(`roadmap.items.${item.key}.description`)}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    {item.releaseUrl ? (
                      <a
                        href={item.releaseUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-300 hover:underline"
                      >
                        <span>{statusLabel}</span>
                        <ArrowUpRight className="size-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span
                        className={cn(
                          'font-mono text-[11px]',
                          item.status === 'active' ? 'text-amber-300' : 'text-zinc-400',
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
        </section>

        {/* Open Source CTA */}
        <section className="border-t border-white/[0.07] py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#0c0d12] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl">
              <p className="font-mono text-xs text-amber-400/90">{t('cta.eyebrow')}</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                {t('cta.title')}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t('cta.description')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={LINKS.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-amber-400 px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-300"
              >
                <span>{t('cta.star')}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={LINKS.issues}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 text-sm font-medium text-foreground transition-colors hover:bg-white/[0.06]"
              >
                <span>{t('cta.issues')}</span>
              </a>
              <a
                href={LINKS.security}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 text-sm font-medium text-foreground transition-colors hover:bg-white/[0.06]"
              >
                <span>{t('cta.security')}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <img
              src="/brand/idwick.svg"
              alt=""
              aria-hidden="true"
              width={20}
              height={20}
              className="size-5 object-contain"
            />
            <span>{t('footer.tagline')}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono">
            <a href={LINKS.repo} target="_blank" rel="noreferrer" className="hover:text-foreground">
              GitHub
            </a>
            <a href={LINKS.architecture} target="_blank" rel="noreferrer" className="hover:text-foreground">
              Docs
            </a>
            <a href={LINKS.license} target="_blank" rel="noreferrer" className="hover:text-foreground">
              MPL-2.0
            </a>
            <a href={LINKS.nvclab} target="_blank" rel="noreferrer" className="hover:text-foreground">
              NvcLab
            </a>
            <a href={LINKS.status} target="_blank" rel="noreferrer" className="hover:text-foreground">
              {t('footer.status')}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default App;
