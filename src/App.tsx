import {
  Activity,
  ArrowUpRight,
  Blocks,
  Box,
  CheckCircle2,
  Cpu,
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
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/CodeBlock';
import { Navbar } from '@/components/Navbar';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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

export function App() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const headlessPoints = t('architecture.modes.headless.points', {
    returnObjects: true,
  }) as string[];
  const bundledPoints = t('architecture.modes.bundled.points', {
    returnObjects: true,
  }) as string[];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      {/* Layered atmospheric flame background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="ambient-orb-a absolute -left-32 -top-40 h-[36rem] w-[36rem] rounded-full bg-amber-500/[0.11] blur-[125px]" />
        <div className="ambient-orb-b absolute -right-24 top-20 h-[32rem] w-[32rem] rounded-full bg-orange-600/[0.11] blur-[130px]" />
        <div className="absolute bottom-[-12rem] left-1/3 h-[28rem] w-[42rem] rounded-full bg-amber-400/[0.06] blur-[140px]" />
        <div className="bg-site-grid absolute inset-0" />
        <div className="bg-site-noise absolute inset-0 opacity-[0.035]" />
      </div>

      <Navbar />

      <main id="main-content">
        {/* Hero */}
        <section className="relative border-b border-border/60">
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <a
                  href={LINKS.milestones}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300 transition-colors hover:bg-amber-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="relative flex size-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-amber-400" />
                  </span>
                  {t('hero.statusPill')}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>

                <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  {t('hero.title')}
                </h1>

                <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                  <span translate="no" className="font-semibold text-foreground">
                    idwick
                  </span>{' '}
                  {t('hero.subtitle')}
                </p>

                <div className="mt-5 inline-flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-3.5 py-2.5 text-xs leading-relaxed text-amber-200/90 sm:text-sm">
                  <Sparkles className="mt-0.5 size-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{t('hero.wipNotice')}</span>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={LINKS.repo}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      buttonVariants({ size: 'lg' }),
                      'h-10 bg-amber-400 px-4 font-medium text-zinc-950 hover:bg-amber-300',
                    )}
                  >
                    <GitBranch className="size-4" aria-hidden="true" />
                    {t('hero.ctaGithub')}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  <a
                    href={LINKS.architecture}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      buttonVariants({ size: 'lg', variant: 'outline' }),
                      'h-10 border-border bg-card/60 px-4 hover:border-amber-500/40 hover:bg-accent',
                    )}
                  >
                    <Layers className="size-4 text-amber-400" aria-hidden="true" />
                    {t('hero.ctaArchitecture')}
                  </a>
                  <a
                    href="#roadmap"
                    className={cn(
                      buttonVariants({ size: 'lg', variant: 'ghost' }),
                      'h-10 px-4 text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {t('hero.ctaRoadmap')}
                  </a>
                </div>
              </div>

              {/* Brand emblem panel */}
              <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
                <div className="relative flex size-64 items-center justify-center rounded-3xl border border-amber-500/25 bg-[#0F172A]/90 p-10 shadow-[0_0_80px_-20px_rgba(249,179,28,0.35)] backdrop-blur-md">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-amber-500/15 via-transparent to-orange-600/15"
                  />
                  <img
                    src="/brand/idwick.svg"
                    alt="idwick emblem"
                    width={176}
                    height={176}
                    className="relative size-44 object-contain drop-shadow-[0_12px_32px_rgba(235,85,12,0.35)]"
                  />
                </div>
              </div>
            </div>

            <dl className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.key}
                  className="rounded-xl border border-border/70 bg-card/60 p-4 backdrop-blur-sm"
                >
                  <dt className="text-xs text-muted-foreground">
                    {t(`hero.metrics.${metric.key}`)}
                  </dt>
                  <dd
                    className="mt-1 font-mono text-xl font-semibold tabular-nums text-foreground sm:text-2xl"
                    translate="no"
                  >
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-amber-400">
                {t('features.eyebrow')}
              </p>
              <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                {t('features.title')}
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">{t('features.subtitle')}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = FEATURE_ICONS[feature.key];
              return (
                <Card
                  key={feature.key}
                  className="group relative flex flex-col overflow-hidden border-border/75 bg-card/55 backdrop-blur-md transition-all duration-300 hover:border-amber-500/45 hover:shadow-[0_0_36px_-16px_rgba(249,179,28,0.3)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-amber-500/10 via-orange-500/[0.02] to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <CardHeader className="relative">
                    <div className="flex size-10 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-400">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <CardTitle className="mt-3 text-lg font-semibold tracking-tight">
                      {t(`features.items.${feature.key}.title`)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col justify-between gap-4">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {t(`features.items.${feature.key}.description`)}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {feature.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="border-border/80 bg-background/60 font-mono text-[11px] font-normal text-muted-foreground"
                          translate="no"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <Separator className="mx-auto max-w-6xl bg-border/60" />

        {/* Architecture */}
        <section id="architecture" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-amber-400">
                {t('architecture.eyebrow')}
              </p>
              <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                {t('architecture.title')}
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">{t('architecture.subtitle')}</p>
          </div>

          <Tabs defaultValue="workspace" className="mt-10">
            <TabsList className="h-auto flex-wrap gap-1 border border-border/70 bg-card/70 p-1">
              <TabsTrigger value="workspace" className="gap-1.5 text-xs sm:text-sm">
                <Box className="size-3.5 text-amber-400" aria-hidden="true" />
                {t('architecture.tabs.workspace')}
              </TabsTrigger>
              <TabsTrigger value="modes" className="gap-1.5 text-xs sm:text-sm">
                <Cpu className="size-3.5 text-amber-400" aria-hidden="true" />
                {t('architecture.tabs.modes')}
              </TabsTrigger>
              <TabsTrigger value="security" className="gap-1.5 text-xs sm:text-sm">
                <ShieldCheck className="size-3.5 text-amber-400" aria-hidden="true" />
                {t('architecture.tabs.security')}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="workspace" className="mt-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {WORKSPACE_CRATES.map((crate) => (
                  <Card
                    key={crate.key}
                    className="flex flex-col border-border/75 bg-card/55 backdrop-blur-md"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-mono text-sm font-semibold text-amber-300"
                          translate="no"
                        >
                          {crate.name}
                        </span>
                        <Badge
                          variant="outline"
                          className={cn(
                            'font-mono text-[10px]',
                            crate.layer === 'domain'
                              ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                              : crate.layer === 'edge'
                                ? 'border-orange-500/40 bg-orange-500/10 text-orange-300'
                                : 'border-border/80 bg-background/60 text-muted-foreground',
                          )}
                        >
                          {t(`architecture.layerLabels.${crate.layer}`)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col justify-between gap-3">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {t(`architecture.crates.${crate.key}`)}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {crate.deps.map((dep) => (
                          <span
                            key={dep}
                            className="rounded-md border border-border/70 bg-background/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                            translate="no"
                          >
                            {dep}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="modes" className="mt-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {(['headless', 'bundled'] as const).map((mode) => {
                  const points = mode === 'headless' ? headlessPoints : bundledPoints;
                  return (
                    <Card
                      key={mode}
                      className="border-border/75 bg-card/55 backdrop-blur-md"
                    >
                      <CardHeader>
                        <Badge
                          variant="outline"
                          className="w-fit border-amber-500/35 bg-amber-500/10 font-mono text-xs text-amber-300"
                          translate="no"
                        >
                          {t(`architecture.modes.${mode}.badge`)}
                        </Badge>
                        <CardTitle className="mt-2 text-xl">
                          {t(`architecture.modes.${mode}.title`)}
                        </CardTitle>
                        <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                          {t(`architecture.modes.${mode}.description`)}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2.5">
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
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="security" className="mt-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {SECURITY_INVARIANTS.map((item) => (
                  <Card
                    key={item}
                    className="border-border/75 bg-card/55 backdrop-blur-md"
                  >
                    <CardHeader className="pb-2">
                      <CardTitle className="flex items-center gap-2 text-base">
                        <ShieldCheck className="size-4 shrink-0 text-amber-400" aria-hidden="true" />
                        <span>{t(`architecture.security.${item}.title`)}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {t(`architecture.security.${item}.description`)}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </section>

        <Separator className="mx-auto max-w-6xl bg-border/60" />

        {/* Quick Start Preview */}
        <section id="quickstart" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <p className="font-mono text-xs uppercase tracking-wider text-amber-400">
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
            <p className="max-w-md text-sm text-muted-foreground">{t('quickstart.subtitle')}</p>
          </div>

          <Tabs defaultValue="compose" className="mt-8">
            <TabsList className="h-auto flex-wrap gap-1 border border-border/70 bg-card/70 p-1">
              <TabsTrigger value="compose" className="font-mono text-xs">
                {t('quickstart.tabs.compose')}
              </TabsTrigger>
              <TabsTrigger value="discovery" className="font-mono text-xs">
                {t('quickstart.tabs.discovery')}
              </TabsTrigger>
              <TabsTrigger value="cli" className="font-mono text-xs">
                {t('quickstart.tabs.cli')}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="compose" className="mt-4">
              <CodeBlock title="docker-compose.yml" code={CODE_SNIPPETS.compose} />
            </TabsContent>
            <TabsContent value="discovery" className="mt-4">
              <CodeBlock
                title="GET /.well-known/openid-configuration"
                code={CODE_SNIPPETS.discovery}
              />
            </TabsContent>
            <TabsContent value="cli" className="mt-4">
              <CodeBlock title="idwick CLI" code={CODE_SNIPPETS.cli} />
            </TabsContent>
          </Tabs>
        </section>

        <Separator className="mx-auto max-w-6xl bg-border/60" />

        {/* Roadmap */}
        <section id="roadmap" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-amber-400">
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
              className={cn(
                buttonVariants({ variant: 'outline', size: 'sm' }),
                'w-fit border-border bg-card/60 hover:border-amber-500/40',
              )}
            >
              {t('roadmap.viewMilestones')}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">{t('roadmap.subtitle')}</p>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {ROADMAP_MILESTONES.map((milestone) => {
              const isActive = milestone.status === 'active';
              return (
                <Card
                  key={milestone.key}
                  className={cn(
                    'flex flex-col border-border/75 bg-card/55 backdrop-blur-md transition-colors',
                    isActive
                      ? 'border-amber-500/45 shadow-[0_0_32px_-16px_rgba(249,179,28,0.3)]'
                      : 'hover:border-border',
                  )}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'font-mono text-sm font-semibold',
                          isActive ? 'text-amber-300' : 'text-foreground',
                        )}
                        translate="no"
                      >
                        {milestone.version}
                      </span>
                      <Badge
                        variant="outline"
                        className={cn(
                          'font-mono text-[10px]',
                          isActive
                            ? 'border-amber-500/45 bg-amber-500/15 text-amber-300'
                            : 'border-border/80 bg-background/60 text-muted-foreground',
                        )}
                      >
                        {t(`roadmap.status.${milestone.status}`)}
                      </Badge>
                    </div>
                    <CardTitle className="mt-1 text-base font-semibold">
                      {t(`roadmap.items.${milestone.key}.title`)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {t(`roadmap.items.${milestone.key}.description`)}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Open Source CTA */}
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-card/70 p-8 backdrop-blur-md sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-amber-500/15 blur-3xl"
            />
            <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-wider text-amber-400">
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
                  className={cn(
                    buttonVariants({ size: 'lg' }),
                    'h-10 bg-amber-400 px-4 font-medium text-zinc-950 hover:bg-amber-300',
                  )}
                >
                  <Terminal className="size-4" aria-hidden="true" />
                  {t('cta.star')}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={LINKS.issues}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ size: 'lg', variant: 'outline' }),
                    'h-10 border-border bg-background/60 px-4 hover:border-amber-500/40',
                  )}
                >
                  {t('cta.issues')}
                </a>
                <a
                  href={LINKS.security}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ size: 'lg', variant: 'ghost' }),
                    'h-10 px-4 text-muted-foreground hover:text-foreground',
                  )}
                >
                  {t('cta.security')}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/60 bg-card/30 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-amber-500/30 bg-[#0F172A] p-1">
              <img
                src="/brand/idwick.svg"
                alt="idwick"
                width={28}
                height={28}
                className="size-full object-contain"
              />
            </span>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-semibold tracking-tight" translate="no">
                  idwick
                </span>
                <a
                  href={LINKS.license}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[11px] text-amber-400/90 hover:text-amber-300"
                  translate="no"
                >
                  MPL-2.0
                </a>
              </div>
              <p className="text-xs text-muted-foreground">{t('footer.tagline')}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <a
              href={LINKS.architecture}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t('footer.architecture')}
            </a>
            <a
              href={LINKS.roadmap}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t('footer.roadmap')}
            </a>
            <a
              href={LINKS.security}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t('footer.security')}
            </a>
            <a
              href={LINKS.status}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Activity className="size-3.5 text-emerald-400" aria-hidden="true" />
              {t('footer.status')}
            </a>
            <a
              href={LINKS.nvclab}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-background/60 px-2.5 py-1 text-xs text-foreground/90 transition-colors hover:border-amber-500/40"
            >
              <img
                src="/brand/nvclab.svg"
                alt="NvcLab"
                width={14}
                height={14}
                className="size-3.5 rounded-sm object-cover"
              />
              <span>{t('footer.builtBy')}</span>
            </a>
            <span className="text-xs text-muted-foreground/70" translate="no">
              © {currentYear} NvcLab
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
