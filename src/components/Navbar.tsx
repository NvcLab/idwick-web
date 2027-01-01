import { ArrowUpRight, Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router-dom';
import { LINKS } from '@/data/idwick';
import {
  normalizeLanguage,
  setAppLanguage,
  SUPPORTED_LANGUAGES,
} from '@/i18n';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { to: '/', key: 'home', end: true },
  { to: '/integrations', key: 'integrations', end: false },
  { to: '/compare', key: 'compare', end: false },
  { to: '/security', key: 'security', end: false },
  { to: '/roadmap', key: 'roadmap', end: false },
] as const;

export function Navbar() {
  const { t, i18n } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentLang = normalizeLanguage(i18n.resolvedLanguage);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:outline-none"
      >
        {t('nav.skipToContent')}
      </a>

      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-5">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            translate="no"
          >
            <span className="flex size-7 items-center justify-center overflow-hidden rounded-md border border-amber-500/35 bg-card p-1">
              <img
                src="/brand/idwick.svg"
                alt=""
                aria-hidden="true"
                width={22}
                height={22}
                className="size-full object-contain"
              />
            </span>
            <span className="text-base font-semibold tracking-tight text-foreground">
              idwick
            </span>
            <span className="hidden rounded border border-emerald-500/35 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300 tabular-nums sm:inline-flex">
              v1.1.0
            </span>
          </Link>

          <nav aria-label={t('nav.primaryLabel')} className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    isActive
                      ? 'bg-secondary text-foreground'
                      : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground',
                  )
                }
              >
                {t(`nav.${item.key}`)}
              </NavLink>
            ))}
            <a
              href={LINKS.docs}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{t('nav.docs')}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={LINKS.demo}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1.5 font-mono text-xs text-emerald-300 transition-colors hover:border-emerald-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex"
          >
            <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>{t('common.demo')}</span>
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>

          <div
            role="group"
            aria-label={t('nav.languageLabel')}
            className="inline-flex items-center gap-0.5 rounded-md border border-border bg-card p-0.5"
            translate="no"
          >
            <Globe className="ms-1.5 me-1 size-3.5 text-muted-foreground" aria-hidden="true" />
            {SUPPORTED_LANGUAGES.map((lng) => {
              const active = currentLang === lng;
              return (
                <button
                  key={lng}
                  type="button"
                  onClick={() => setAppLanguage(lng)}
                  aria-pressed={active}
                  className={cn(
                    'rounded px-2 py-1 font-mono text-xs font-medium uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    active
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {lng}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? t('nav.menuClose') : t('nav.menuOpen')}
            className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
          >
            {mobileOpen ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label={t('nav.primaryLabel')}
          className="border-t border-border bg-background px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-secondary text-foreground'
                      : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground',
                  )
                }
              >
                {t(`nav.${item.key}`)}
              </NavLink>
            ))}
            <a
              href={LINKS.docs}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
            >
              <span>{t('nav.docs')}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <a
              href={LINKS.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-emerald-300 hover:bg-secondary/60"
            >
              <span>{t('common.demo')}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
