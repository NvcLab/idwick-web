import { ArrowUpRight, Globe, Terminal } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { LINKS } from '@/data/idwick';
import {
  normalizeLanguage,
  setAppLanguage,
  SUPPORTED_LANGUAGES,
} from '@/i18n';
import { cn } from '@/lib/utils';

export function Navbar() {
  const { t, i18n } = useTranslation();
  const currentLang = normalizeLanguage(i18n.resolvedLanguage);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6 lg:px-8">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-amber-400 focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-zinc-950 focus:outline-none"
      >
        {t('nav.skipToContent')}
      </a>

      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border border-white/[0.08] bg-background/75 px-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl sm:px-4">
        <a
          href="#"
          className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          translate="no"
        >
          <span className="flex size-8 items-center justify-center overflow-hidden rounded-lg border border-amber-500/30 bg-[#0F172A] p-1 shadow-sm transition-colors group-hover:border-amber-400/70">
            <img
              src="/brand/idwick.svg"
              alt=""
              aria-hidden="true"
              width={26}
              height={26}
              className="size-full object-contain"
            />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-foreground">
            idwick
          </span>
          <Badge
            variant="outline"
            className="hidden border-amber-500/35 bg-amber-500/10 font-mono text-[10px] font-medium text-amber-300 sm:inline-flex"
          >
            v0.5.0 · WIP
          </Badge>
        </a>

        <nav
          aria-label={t('nav.primaryLabel')}
          className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.02] p-1 md:flex"
        >
          <a
            href="#features"
            className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t('nav.features')}
          </a>
          <a
            href="#config"
            className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t('nav.config')}
          </a>
          <a
            href="#modules"
            className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t('nav.modules')}
          </a>
          <a
            href="#architecture"
            className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t('nav.architecture')}
          </a>
          <a
            href="#roadmap"
            className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t('nav.roadmap')}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={t('nav.languageLabel')}
            className="relative inline-flex items-center gap-0.5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-0.5"
            translate="no"
          >
            <Globe className="ml-1.5 mr-1 size-3.5 text-muted-foreground" aria-hidden="true" />
            {SUPPORTED_LANGUAGES.map((lng) => {
              const active = currentLang === lng;
              return (
                <button
                  key={lng}
                  type="button"
                  onClick={() => setAppLanguage(lng)}
                  aria-pressed={active}
                  className={cn(
                    'relative inline-flex min-h-8 min-w-8 items-center justify-center rounded-lg px-2.5 py-1 font-mono text-xs font-medium uppercase transition-[color,background-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    active
                      ? 'bg-amber-400 text-zinc-950 shadow-[0_0_16px_rgba(251,191,36,0.35)]'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {lng}
                </button>
              );
            })}
          </div>

          <a
            href={LINKS.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.03] px-3 text-xs font-medium text-foreground transition-colors hover:border-amber-400/40 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Terminal className="size-3.5 text-amber-400" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only" translate="no">
              GitHub
            </span>
            <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
