import {
  Activity,
  ArrowUpRight,
  Blocks,
  Box,
  CheckCircle2,
  Cpu,
  FileCode2,
  Fingerprint,
  GitBranch,
  KeyRound,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { LazyMotion, MotionConfig, domAnimation, m } from 'motion/react';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/CodeBlock';
import ScrollIndex from '@/components/kokonutui/scroll-index';
import SmoothTab from '@/components/kokonutui/smooth-tab';
import type { SwipeTabItem } from '@/components/kokonutui/smooth-tab';
import TopoBackground from '@/components/kokonutui/topo-background';
import { Navbar } from '@/components/Navbar';
import { Badge } from '@/components/ui/badge';
import {
  CODE_SNIPPETS,
  FEATURES,
  HERO_METRICS,
  LINKS,
  ROADMAP_MILESTONES,
  SECURITY_INVARIANTS,
  WORKSPACE_CRATES,
} from '@/data/idwick';
import type { FeatureKey } from '@/data/idwick';
import { cn } from '@/lib/utils';

const FEATURE_ICONS: Record<FeatureKey, LucideIcon> = {
  headless: Blocks,
  oidc: KeyRound,
  crypto: Lock,
  providers: Fingerprint,
  selfhost: Server,
  dx: Wrench,
};

const FEATURE_SPAN: Record<FeatureKey, string> = {
  headless: 'lg:col-span-7',
  crypto: 'lg:col-span-5',
  oidc: 'lg:col-span-5',
  providers: 'lg:col-span-7',
  selfhost: 'lg:col-span-6',
  dx: 'lg:col-span-6',
};

const FEATURE_ORDER: FeatureKey[] = [
  'headless',
  'crypto',
  'oidc',
  'providers',
  'selfhost',
  'dx',
];

const SURFACE_CARD =
  'bg-linear-to-b from-card/90 to-background/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.075),0_14px_36px_-18px_rgba(0,0,0,0.75)]';

const PRIMARY_GRADIENT_LINK =
  'group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-xl border border-amber-400/45 bg-linear-to-b from-amber-500/25 via-orange-500/15 to-amber-950/60 px-5 text-sm font-medium text-amber-100 shadow-[inset_0_1px_0_rgba(254,215,170,0.28),0_10px_28px_-12px_rgba(245,158,11,0.55)] transition-[border-color,background-color,box-shadow] duration-200 hover:border-amber-300/70 hover:from-amber-400/30 hover:via-orange-500/20 hover:shadow-[inset_0_1px_0_rgba(254,215,170,0.4),0_12px_32px_-10px_rgba(245,158,11,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const FADE_UP = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
};

export function App() {
  const { t, i18n } = useTranslation();
  const currentYear = new Date().getFullYear();

  const headlessPoints = t('architecture.modes.headless.points', {
    returnObjects: true,
  }) as string[];
  const bundledPoints = t('architecture.modes.bundled.points', {
    returnObjects: true,
  }) as string[];

  const orderedFeatures = useMemo(
    () =>
      FEATURE_ORDER.map((key) => FEATURES.find((f) => f.key === key)).filter(
        (f): f is (typeof FEATURES)[number] => Boolean(f),
      ),
    [],
  );

  const domainCrates = WORKSPACE_CRATES.filter((c) => c.layer === 'domain');
  const adapterCrates = WORKSPACE_CRATES.filter((c) => c.layer === 'adapter');
  const edgeCrates = WORKSPACE_CRATES.filter((c) => c.layer === 'edge');

  const architectureTabs = useMemo<SwipeTabItem[]>(
    () => [
      {
        id: 'workspace',
        title: t('architecture.tabs.workspace'),
        icon: Box,
        content: (
          <div className="space-y-4">
            {(
              [
                {
                  layer: 'edge' as const,
                  crates: edgeCrates,
                  cols: 'grid-cols-1',
                  accent: 'border-orange-500/30 bg-orange-500/[0.05]',
                  badge: 'border-orange-500/40 bg-orange-500/15 text-orange-300',
                },
                {
                  layer: 'adapter' as const,
                  crates: adapterCrates,
                  cols: 'grid-cols-1 md:grid-cols-2',
                  accent: 'border-white/[0.08] bg-white/[0.02]',
                  badge: 'border-white/15 bg-white/[0.05] text-zinc-300',
                },
                {
                  layer: 'domain' as const,
                  crates: domainCrates,
                  cols: 'grid-cols-1',
                  accent: 'border-amber-500/35 bg-amber-500/[0.06]',
                  badge: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
                },
              ] as const
            ).map((group) => (
              <div
                key={group.layer}
                className={cn('rounded-xl border p-4', group.accent)}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <Badge
                    variant="outline"
                    className={cn(
                      'font-mono text-[10px] uppercase tracking-wider',
                      group.badge,
                    )}
                  >
                    {t(`architecture.layerLabels.${group.layer}`)}
                  </Badge>
                  <span
                    className="font-mono text-[11px] text-muted-foreground"
                    translate="no"
                  >
                    {group.crates.length === 1
                      ? group.crates[0].name
                      : `${group.crates.length} crates`}
                  </span>
                </div>

                <div className={cn('grid gap-3', group.cols)}>
                  {group.crates.map((crate) => (
                    <div
                      key={crate.key}
                      className={cn(
                        SURFACE_CARD,
                        'flex min-w-0 flex-col justify-between gap-3 rounded-xl border border-white/[0.08] p-4',
                      )}
                    >
                      <div>
                        <span
                          className="font-mono text-sm font-semibold text-amber-300"
                          translate="no"
                        >
                          {crate.name}
                        </span>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {t(`architecture.crates.${crate.key}`)}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {crate.deps.map((dep) => (
                          <span
                            key={dep}
                            className="rounded-md border border-white/[0.08] bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                            translate="no"
                          >
                            {dep}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ),
      },
      {
        id: 'modes',
        title: t('architecture.tabs.modes'),
        icon: Cpu,
        content: (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {(['headless', 'bundled'] as const).map((mode) => {
              const points = mode === 'headless' ? headlessPoints : bundledPoints;
              const isHeadless = mode === 'headless';
              return (
                <div
                  key={mode}
                  className={cn(
                    SURFACE_CARD,
                    'relative flex min-w-0 flex-col justify-between overflow-hidden rounded-xl border p-6',
                    isHeadless ? 'border-amber-500/30' : 'border-white/[0.08]',
                  )}
                >
                  <div>
                    <Badge
                      variant="outline"
                      className="w-fit border-amber-500/35 bg-amber-500/10 font-mono text-xs text-amber-300"
                      translate="no"
                    >
                      {t(`architecture.modes.${mode}.badge`)}
                    </Badge>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
                      {t(`architecture.modes.${mode}.title`)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {t(`architecture.modes.${mode}.description`)}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-5">
                    {points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-foreground/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-amber-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        ),
      },
      {
        id: 'security',
        title: t('architecture.tabs.security'),
        icon: ShieldCheck,
        content: (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SECURITY_INVARIANTS.map((item) => (
              <div
                key={item}
                className={cn(
                  SURFACE_CARD,
                  'min-w-0 rounded-xl border border-white/[0.08] p-5 transition-colors hover:border-amber-500/30',
                )}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-amber-500/25 bg-amber-500/10 text-amber-400">
                    <ShieldCheck className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold tracking-tight text-foreground">
                    {t(`architecture.security.${item}.title`)}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {t(`architecture.security.${item}.description`)}
                </p>
              </div>
            ))}
          </div>
        ),
      },
    ],
    [
      t,
      i18n.resolvedLanguage,
      headlessPoints,
      bundledPoints,
      domainCrates,
      adapterCrates,
      edgeCrates,
    ],
  );

  const quickstartTabs = useMemo<SwipeTabItem[]>(
    () => [
      {
        id: 'compose',
        title: t('quickstart.tabs.compose'),
        icon: Server,
        content: <CodeBlock title="docker-compose.yml" code={CODE_SNIPPETS.compose} />,
      },
      {
        id: 'discovery',
        title: t('quickstart.tabs.discovery'),
        icon: FileCode2,
        content: (
          <CodeBlock
            title="GET /.well-known/openid-configuration"
            code={CODE_SNIPPETS.discovery}
          />
        ),
      },
      {
        id: 'cli',
        title: t('quickstart.tabs.cli'),
        icon: Terminal,
        content: <CodeBlock title="idwick CLI" code={CODE_SNIPPETS.cli} />,
      },
    ],
    [t, i18n.resolvedLanguage],
  );

  const previewRows = [
    {
      label: t('hero.preview.memoryLabel'),
      value: t('hero.preview.memoryValue'),
      accent: true,
    },
    {
      label: t('hero.preview.signingLabel'),
      value: t('hero.preview.signingValue'),
      accent: false,
    },
    {
      label: t('hero.preview.flowLabel'),
      value: t('hero.preview.flowValue'),
      accent: false,
    },
    {
      label: t('hero.preview.uiLabel'),
      value: t('hero.preview.uiValue'),
      accent: false,
    },
  ];

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip text-foreground">
        {/* Full-page layered atmospheric background (pure Tailwind CSS 4) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(60%_48%_at_16%_0%,rgba(245,158,11,0.22),transparent_68%),radial-gradient(52%_44%_at_88%_24%,rgba(234,88,12,0.18),transparent_70%),radial-gradient(58%_46%_at_46%_85%,rgba(99,102,241,0.14),transparent_74%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_90%_75%_at_50%_30%,#000_30%,transparent_100%)]" />
        </div>

        <div className="relative z-10">
          <Navbar />

          <ScrollIndex scroller="window" selector="h2">
            <main id="main-content">
              {/* Hero */}
              <section className="relative overflow-hidden border-b border-border/70">
                <TopoBackground
                  className="block min-h-0 bg-transparent text-amber-300/80 dark:bg-transparent dark:text-amber-300/80"
                  interval={0.14}
                  speed={0.45}
                  interactive
                  seed={17}
                  labels={false}
                >
                  <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 pt-14 text-foreground sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                      <div className="min-w-0 lg:col-span-7">
                        <a
                          href={LINKS.milestones}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/[0.08] px-3 py-1 text-xs font-medium text-amber-300 backdrop-blur-md transition-colors hover:border-amber-400/50 hover:bg-amber-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <span className="relative flex size-2" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                            <span className="relative inline-flex size-2 rounded-full bg-amber-400" />
                          </span>
                          {t('hero.statusPill')}
                          <ArrowUpRight
                            className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>

                        <h1 className="mt-6 bg-linear-to-b from-white via-zinc-100 to-amber-100/80 bg-clip-text text-balance text-4xl font-semibold tracking-tight text-transparent sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                          {t('hero.title')}
                        </h1>

                        <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                          <span translate="no" className="font-semibold text-foreground">
                            idwick
                          </span>{' '}
                          {t('hero.subtitle')}
                        </p>

                        <div className="mt-5 inline-flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-3.5 py-2.5 text-xs leading-relaxed text-amber-200/90 backdrop-blur-sm sm:text-sm">
                          <Sparkles
                            className="mt-0.5 size-4 shrink-0 text-amber-400"
                            aria-hidden="true"
                          />
                          <span>{t('hero.wipNotice')}</span>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                          <a
                            href={LINKS.repo}
                            target="_blank"
                            rel="noreferrer"
                            className={PRIMARY_GRADIENT_LINK}
                          >
                            <GitBranch className="size-4 text-amber-300" aria-hidden="true" />
                            {t('hero.ctaGithub')}
                            <ArrowUpRight
                              className="size-4 text-amber-300/90 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </a>

                          <a
                            href={LINKS.architecture}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 text-sm font-medium text-foreground backdrop-blur-md transition-colors hover:border-amber-400/40 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <Layers className="size-4 text-amber-400" aria-hidden="true" />
                            {t('hero.ctaArchitecture')}
                          </a>

                          <a
                            href="#roadmap"
                            className="inline-flex h-11 items-center rounded-xl px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/[0.04] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {t('hero.ctaRoadmap')}
                          </a>
                        </div>
                      </div>

                      {/* Runtime Spec Preview Panel */}
                      <div className="min-w-0 lg:col-span-5">
                        <div
                          className={cn(
                            SURFACE_CARD,
                            'relative overflow-hidden rounded-3xl border border-amber-500/25',
                          )}
                        >
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-amber-400/70 to-transparent"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-linear-to-b from-amber-500/[0.09] via-transparent to-orange-600/[0.05]"
                          />

                          {/* Header bar */}
                          <div className="relative flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-5 py-3.5">
                            <div className="flex items-center gap-2.5">
                              <span className="flex size-7 items-center justify-center rounded-lg border border-amber-500/30 bg-[#0B1020] p-1">
                                <img
                                  src="/brand/idwick.svg"
                                  alt=""
                                  aria-hidden="true"
                                  width={24}
                                  height={24}
                                  className="size-full object-contain"
                                />
                              </span>
                              <span
                                className="font-mono text-xs font-medium text-zinc-200"
                                translate="no"
                              >
                                {t('hero.preview.header')}
                              </span>
                            </div>
                            <span
                              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300"
                              translate="no"
                            >
                              <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                              {t('hero.preview.status')}
                            </span>
                          </div>

                          {/* Spec rows */}
                          <dl className="relative divide-y divide-white/[0.06] px-5 py-2">
                            {previewRows.map((row) => (
                              <div
                                key={row.label}
                                className="flex items-center justify-between gap-4 py-3"
                              >
                                <dt className="text-xs text-muted-foreground">{row.label}</dt>
                                <dd
                                  className={cn(
                                    'font-mono text-xs font-medium tabular-nums',
                                    row.accent ? 'text-amber-300' : 'text-zinc-100',
                                  )}
                                  translate="no"
                                >
                                  {row.value}
                                </dd>
                              </div>
                            ))}
                          </dl>

                          {/* Endpoint strip */}
                          <div
                            className="relative flex flex-wrap gap-1.5 border-t border-white/[0.07] bg-black/25 px-5 py-3.5 font-mono text-[11px] text-zinc-400"
                            translate="no"
                          >
                            {['/.well-known/jwks.json', '/oauth/authorize', '/oauth/token', '/metrics'].map(
                              (ep) => (
                                <span
                                  key={ep}
                                  className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-amber-200/85"
                                >
                                  {ep}
                                </span>
                              ),
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Segmented Metric Bar */}
                    <dl
                      className={cn(
                        SURFACE_CARD,
                        'mt-14 grid grid-cols-2 divide-y divide-white/[0.06] overflow-hidden rounded-2xl border border-white/[0.08] sm:grid-cols-4 sm:divide-x sm:divide-y-0',
                      )}
                    >
                      {HERO_METRICS.map((metric) => (
                        <div
                          key={metric.key}
                          className="px-5 py-4 transition-colors hover:bg-white/[0.025]"
                        >
                          <dt className="text-xs font-medium text-muted-foreground">
                            {t(`hero.metrics.${metric.key}`)}
                          </dt>
                          <dd
                            className="mt-1.5 font-mono text-xl font-semibold tracking-tight tabular-nums text-foreground sm:text-2xl"
                            translate="no"
                          >
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </TopoBackground>
              </section>

              {/* Features — Asymmetric 12-Col Bento */}
              <section
                id="features"
                className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
              >
                <m.div
                  {...FADE_UP}
                  className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
                >
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber-400">
                      {t('features.eyebrow')}
                    </p>
                    <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                      {t('features.title')}
                    </h2>
                  </div>
                  <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                    {t('features.subtitle')}
                  </p>
                </m.div>

                <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
                  {orderedFeatures.map((feature, index) => {
                    const Icon = FEATURE_ICONS[feature.key];
                    const isFeatured = feature.key === 'headless' || feature.key === 'providers';
                    return (
                      <m.article
                        key={feature.key}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.12 }}
                        transition={{
                          duration: 0.4,
                          delay: index * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={cn(
                          SURFACE_CARD,
                          'group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] p-6 transition-[border-color,box-shadow,background-color] duration-300 hover:border-amber-500/40',
                          FEATURE_SPAN[feature.key],
                        )}
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-amber-400/55 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        />

                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex size-10 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-400">
                              <Icon className="size-5" aria-hidden="true" />
                            </div>
                            {isFeatured && (
                              <span
                                className="rounded-full border border-amber-500/25 bg-amber-500/[0.07] px-2.5 py-0.5 font-mono text-[10px] text-amber-300"
                                translate="no"
                              >
                                {feature.key === 'headless'
                                  ? 'SERVE_UI=false | true'
                                  : '(provider, id)'}
                              </span>
                            )}
                          </div>

                          <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                            {t(`features.items.${feature.key}.title`)}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {t(`features.items.${feature.key}.description`)}
                          </p>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                          {feature.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-white/[0.07] bg-background/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                              translate="no"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </m.article>
                    );
                  })}
                </div>
              </section>

              {/* Architecture — KokonutUI SmoothTab */}
              <section
                id="architecture"
                className="scroll-mt-24 border-t border-border/60 bg-white/[0.01]"
              >
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
                  <m.div
                    {...FADE_UP}
                    className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
                  >
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber-400">
                        {t('architecture.eyebrow')}
                      </p>
                      <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                        {t('architecture.title')}
                      </h2>
                    </div>
                    <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                      {t('architecture.subtitle')}
                    </p>
                  </m.div>

                  <div className="mt-10">
                    <SmoothTab
                      items={architectureTabs}
                      defaultTabId="workspace"
                      activeColor="bg-amber-400"
                      activeTextColor="text-zinc-950"
                      label={t('architecture.title')}
                      className="max-w-none"
                    />
                  </div>
                </div>
              </section>

              {/* Quick Start Preview — KokonutUI SmoothTab + Terminal CodeBlock */}
              <section
                id="quickstart"
                className="scroll-mt-24 border-t border-border/60"
              >
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
                  <m.div
                    {...FADE_UP}
                    className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber-400">
                          {t('quickstart.eyebrow')}
                        </p>
                        <Badge
                          variant="outline"
                          className="border-amber-500/35 bg-amber-500/10 font-mono text-[10px] text-amber-300"
                        >
                          {t('quickstart.previewBadge')}
                        </Badge>
                      </div>
                      <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                        {t('quickstart.title')}
                      </h2>
                    </div>
                    <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                      {t('quickstart.subtitle')}
                    </p>
                  </m.div>

                  <div className="mt-10">
                    <SmoothTab
                      items={quickstartTabs}
                      defaultTabId="compose"
                      activeColor="bg-amber-400"
                      activeTextColor="text-zinc-950"
                      label={t('quickstart.title')}
                      className="max-w-none"
                    />
                  </div>
                </div>
              </section>

              {/* Roadmap — Vertical Timeline */}
              <section
                id="roadmap"
                className="scroll-mt-24 border-t border-border/60 bg-white/[0.01]"
              >
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
                  <m.div
                    {...FADE_UP}
                    className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
                  >
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber-400">
                        {t('roadmap.eyebrow')}
                      </p>
                      <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                        {t('roadmap.title')}
                      </h2>
                    </div>
                    <a
                      href={LINKS.milestones}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-amber-400/40 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {t('roadmap.viewMilestones')}
                      <ArrowUpRight className="size-3.5 text-amber-400" aria-hidden="true" />
                    </a>
                  </m.div>

                  <ol className="relative mt-10 space-y-4">
                    {ROADMAP_MILESTONES.map((milestone, index) => {
                      const isDone = milestone.status === 'done';
                      const isActive = milestone.status === 'active';
                      const isStable = milestone.key === 'v10';
                      const isFuture = milestone.status === 'future';
                      const nextMilestone = ROADMAP_MILESTONES[index + 1];
                      const isLastSegment = index === ROADMAP_MILESTONES.length - 2;
                      const connectorClass = nextMilestone
                        ? isDone && nextMilestone.status === 'done'
                          ? 'bg-emerald-400/80'
                          : isDone && nextMilestone.status === 'active'
                            ? 'bg-linear-to-b from-emerald-400/80 to-amber-400/85'
                            : isDone
                              ? 'bg-linear-to-b from-emerald-400/80 to-white/15'
                              : isActive
                                ? 'bg-linear-to-b from-amber-400/85 to-white/15'
                                : isLastSegment
                                  ? 'bg-linear-to-b from-white/15 to-transparent'
                                  : 'bg-white/15'
                        : null;
                      return (
                        <m.li
                          id={`milestone-${milestone.key}`}
                          key={milestone.key}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.15 }}
                          transition={{
                            duration: 0.35,
                            delay: index * 0.03,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="relative scroll-mt-28 pl-11 sm:pl-[124px]"
                        >
                          {/* Per-segment vertical timeline rail */}
                          {connectorClass && (
                            <span
                              aria-hidden="true"
                              className={cn(
                                'pointer-events-none absolute -bottom-[38px] left-[15px] top-[37px] z-0 w-px sm:left-[87px]',
                                connectorClass,
                              )}
                            />
                          )}

                          {/* Desktop left version label */}
                          <span
                            className={cn(
                              'absolute left-0 top-5 hidden w-16 text-right font-mono text-xs font-semibold sm:block',
                              isDone
                                ? 'text-emerald-300'
                                : isActive
                                  ? 'text-amber-300'
                                  : isStable
                                    ? 'text-emerald-300'
                                    : isFuture
                                      ? 'text-muted-foreground'
                                      : 'text-zinc-400',
                            )}
                            translate="no"
                          >
                            {milestone.version}
                          </span>

                          {/* Timeline node */}
                          <span
                            aria-hidden="true"
                            className={cn(
                              'absolute left-[7px] top-[21px] z-10 flex size-[17px] items-center justify-center rounded-full border sm:left-[79px]',
                              isDone
                                ? 'border-emerald-400 bg-emerald-500/25 shadow-[0_0_18px_rgba(52,211,153,0.45)]'
                                : isActive
                                  ? 'border-amber-300 bg-amber-400/20 shadow-[0_0_18px_rgba(251,191,36,0.55)]'
                                  : isStable
                                    ? 'border-emerald-400/70 bg-emerald-500/20 shadow-[0_0_16px_rgba(52,211,153,0.35)]'
                                    : isFuture
                                      ? 'border-white/15 bg-zinc-950'
                                      : 'border-white/25 bg-zinc-950',
                            )}
                          >
                            <span
                              className={cn(
                                'size-2 rounded-full',
                                isDone
                                  ? 'bg-emerald-400'
                                  : isActive
                                    ? 'bg-amber-400'
                                    : isStable
                                      ? 'bg-emerald-400'
                                      : isFuture
                                        ? 'bg-zinc-600'
                                        : 'bg-zinc-400',
                              )}
                            />
                            {isActive && (
                              <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-400/60" />
                            )}
                          </span>

                          {/* Subtle horizontal connector tick */}
                          <span
                            aria-hidden="true"
                            className={cn(
                              'absolute left-[24px] top-[29px] h-px w-5 sm:left-[96px] sm:w-7',
                              isDone
                                ? 'bg-emerald-400/50'
                                : isActive
                                  ? 'bg-amber-400/50'
                                  : isStable
                                    ? 'bg-emerald-400/40'
                                    : 'bg-white/10',
                            )}
                          />

                          <div
                            className={cn(
                              SURFACE_CARD,
                              'relative overflow-hidden rounded-2xl border p-5 transition-[border-color,box-shadow,background-color] duration-250',
                              isDone
                                ? 'border-emerald-500/40 shadow-[0_0_32px_-18px_rgba(52,211,153,0.32)]'
                                : isActive
                                  ? 'border-amber-500/45 shadow-[0_0_38px_-16px_rgba(249,179,28,0.38)]'
                                  : isStable
                                    ? 'border-emerald-500/35 hover:border-emerald-400/55'
                                    : 'border-white/[0.08] hover:border-white/15',
                            )}
                          >
                            {(isDone || isActive || isStable) && (
                              <div
                                aria-hidden="true"
                                className={cn(
                                  'pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r',
                                  isActive
                                    ? 'from-transparent via-amber-400/75 to-transparent'
                                    : 'from-transparent via-emerald-400/70 to-transparent',
                                )}
                              />
                            )}

                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2.5">
                                <span
                                  className={cn(
                                    'rounded-md border px-2 py-0.5 font-mono text-xs font-semibold sm:hidden',
                                    isDone
                                      ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300'
                                      : isActive
                                        ? 'border-amber-400/45 bg-amber-500/15 text-amber-300'
                                        : isStable
                                          ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                                          : 'border-white/10 bg-white/[0.04] text-foreground',
                                  )}
                                  translate="no"
                                >
                                  {milestone.version}
                                </span>
                                <h3 className="text-base font-semibold tracking-tight text-foreground">
                                  {t(`roadmap.items.${milestone.key}.title`)}
                                </h3>
                              </div>

                              {isDone && milestone.releaseUrl ? (
                                <a
                                  href={milestone.releaseUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full border border-emerald-500/45 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300 transition-colors hover:border-emerald-400/70 hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                  <CheckCircle2 className="size-3" aria-hidden="true" />
                                  {t('roadmap.status.done', {
                                    version: milestone.releaseTag ?? milestone.version,
                                  })}
                                  <ArrowUpRight className="size-3" aria-hidden="true" />
                                </a>
                              ) : (
                                <Badge
                                  variant="outline"
                                  className={cn(
                                    'font-mono text-[10px]',
                                    isDone
                                      ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-300'
                                      : isActive
                                        ? 'border-amber-500/45 bg-amber-500/15 text-amber-300'
                                        : isStable
                                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                                          : 'border-white/[0.09] bg-background/60 text-muted-foreground',
                                  )}
                                >
                                  {t(`roadmap.status.${milestone.status}`)}
                                </Badge>
                              )}
                            </div>

                            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                              {t(`roadmap.items.${milestone.key}.description`)}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3.5">
                              {milestone.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className={cn(
                                    'rounded-md border px-2 py-0.5 font-mono text-[11px]',
                                    isDone
                                      ? 'border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-200/90'
                                      : isActive
                                        ? 'border-amber-500/25 bg-amber-500/[0.08] text-amber-200/90'
                                        : isStable
                                          ? 'border-emerald-500/25 bg-emerald-500/[0.07] text-emerald-200/90'
                                          : 'border-white/[0.07] bg-background/60 text-muted-foreground',
                                  )}
                                  translate="no"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </m.li>
                      );
                    })}
                  </ol>
                </div>
              </section>

              {/* Open Source CTA */}
              <section className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
                <m.div
                  {...FADE_UP}
                  className={cn(
                    SURFACE_CARD,
                    'relative overflow-hidden rounded-3xl border border-amber-500/30 p-8 sm:p-10',
                  )}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-amber-400/65 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-amber-500/12 blur-3xl"
                  />

                  <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                    <div className="max-w-2xl">
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber-400">
                        {t('cta.eyebrow')}
                      </p>
                      <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                        {t('cta.title')}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {t('cta.description')}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={LINKS.repo}
                        target="_blank"
                        rel="noreferrer"
                        className={PRIMARY_GRADIENT_LINK}
                      >
                        <Terminal className="size-4 text-amber-300" aria-hidden="true" />
                        {t('cta.star')}
                        <ArrowUpRight
                          className="size-4 text-amber-300/90 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>

                      <a
                        href={LINKS.issues}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-11 items-center rounded-xl border border-white/[0.1] bg-background/60 px-4 text-sm font-medium text-foreground transition-colors hover:border-amber-400/40 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {t('cta.issues')}
                      </a>

                      <a
                        href={LINKS.security}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-11 items-center rounded-xl px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/[0.04] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {t('cta.security')}
                      </a>
                    </div>
                  </div>
                </m.div>
              </section>
            </main>
          </ScrollIndex>

          {/* Footer */}
          <footer className="border-t border-white/[0.07] bg-background/80">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-amber-500/30 bg-[#0F172A] p-1">
                  <img
                    src="/brand/idwick.svg"
                    alt=""
                    aria-hidden="true"
                    width={30}
                    height={30}
                    loading="lazy"
                    className="size-full object-contain"
                  />
                </span>
                <div className="space-y-0.5">
                  <span className="font-semibold tracking-tight" translate="no">
                    idwick
                  </span>
                  <p className="text-xs text-muted-foreground">{t('footer.tagline')}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <a
                  href={LINKS.nvclab}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 py-1.5 transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  translate="no"
                >
                  nvclab.com
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
                <a
                  href={LINKS.status}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 py-1.5 transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Activity className="size-3.5 text-amber-400" aria-hidden="true" />
                  {t('footer.status')}
                </a>
                <a
                  href={LINKS.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 py-1.5 transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  translate="no"
                >
                  GitHub
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
                <a
                  href={LINKS.license}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center py-1.5 font-mono text-xs transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  translate="no"
                >
                  MPL-2.0
                </a>
                <span className="py-1.5 font-mono text-xs text-muted-foreground" translate="no">
                  © {currentYear} NvcLab
                </span>
              </div>
            </div>
          </footer>
        </div>
      </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
