import { KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { FEATURE_ORDER, type FeatureKey } from '@/data/idwick';

function FeatureWidget({ feature }: { feature: FeatureKey }) {
  const { t } = useTranslation();

  switch (feature) {
    case 'stack':
      return (
        <div
          translate="no"
          className="mt-5 flex flex-wrap gap-1.5 rounded-lg border border-white/[0.06] bg-[#08090d] p-3 font-mono text-[11px]"
        >
          {['Caddy', 'Nginx', 'Traefik', 'Grafana', 'Forgejo', 'Immich', 'Nextcloud', '+OIDC'].map(
            (name) => (
              <span
                key={name}
                className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-zinc-300"
              >
                {name}
              </span>
            ),
          )}
        </div>
      );

    case 'api':
      return (
        <div
          translate="no"
          className="mt-5 space-y-1.5 rounded-lg border border-white/[0.06] bg-[#08090d] p-3 font-mono text-[11px]"
        >
          <div className="flex items-center justify-between gap-2 rounded bg-white/[0.025] px-2 py-1">
            <span className="text-zinc-300">
              <span className="text-amber-300">GET</span> /openapi.json
            </span>
            <span className="text-emerald-400">200</span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded bg-white/[0.025] px-2 py-1">
            <span className="text-zinc-400">SERVE_UI=true</span>
            <span className="text-zinc-300">/login · /profile · /admin</span>
          </div>
        </div>
      );

    case 'providers':
      return (
        <div className="mt-5 space-y-2 rounded-lg border border-white/[0.06] bg-[#08090d] p-3">
          <div className="flex items-center justify-center gap-2 rounded-md border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-xs font-medium text-amber-200">
            <KeyRound className="size-3.5 text-amber-400" aria-hidden="true" />
            <span>{t('features.widgets.passkeyBtn')}</span>
          </div>
          <div translate="no" className="grid grid-cols-4 gap-1.5 font-mono text-[10px] text-zinc-300">
            {['Google', 'GitHub', 'Telegram', 'Apple'].map((p) => (
              <span
                key={p}
                className="truncate rounded border border-white/[0.07] bg-white/[0.03] py-1 text-center"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      );

    case 'credentials':
      return (
        <div className="mt-5 space-y-2 rounded-lg border border-white/[0.06] bg-[#08090d] p-3 font-mono text-[11px]">
          <div className="flex items-center justify-between rounded border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 text-zinc-300">
            <span translate="no">alice@example.com</span>
            <Lock className="size-3 text-zinc-500" aria-hidden="true" />
          </div>
          <div className="flex items-center justify-between gap-2 text-[10px] text-zinc-400">
            <span translate="no" className="tracking-widest text-zinc-300">
              ••••••
            </span>
            <span translate="no" className="text-emerald-400">
              Argon2id · HIBP · TOTP
            </span>
          </div>
        </div>
      );

    case 'security':
      return (
        <div className="mt-5 space-y-2 rounded-lg border border-white/[0.06] bg-[#08090d] p-3 font-mono text-[11px]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
              <ShieldCheck className="size-3" aria-hidden="true" />
              {t('features.widgets.allowed')}
            </span>
            <span className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-amber-300">
              {t('features.widgets.challenged')}
            </span>
            <span className="rounded border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 text-rose-300">
              {t('features.widgets.blocked')}
            </span>
          </div>
          <div translate="no" className="text-[10px] text-zinc-400">
            PKCE S256 · GETDEL · TRUSTED_PROXIES
          </div>
        </div>
      );

    case 'audit':
      return (
        <div className="mt-5 space-y-1.5 rounded-lg border border-white/[0.06] bg-[#08090d] p-3 font-mono text-[11px]">
          {[
            { time: '10:50', actor: 'alice', action: t('features.widgets.audit1'), tone: 'text-emerald-400' },
            { time: '10:48', actor: 'bob', action: t('features.widgets.audit2'), tone: 'text-zinc-300' },
            { time: '10:45', actor: 'admin', action: t('features.widgets.audit3'), tone: 'text-amber-300' },
            { time: '10:42', actor: 'carol', action: t('features.widgets.audit4'), tone: 'text-rose-400' },
          ].map((row) => (
            <div key={row.time + row.actor} className="flex items-center gap-2 truncate">
              <span className="shrink-0 text-zinc-500 tabular-nums">{row.time}</span>
              <span translate="no" className="shrink-0 text-zinc-200">
                {row.actor}
              </span>
              <span className={`truncate ${row.tone}`}>{row.action}</span>
            </div>
          ))}
        </div>
      );
  }
}

export function FeatureBentoGrid() {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
      {FEATURE_ORDER.map((key, idx) => (
        <div
          key={key}
          className="flex flex-col justify-between bg-[#0c0d12] p-5 sm:p-6"
        >
          <div>
            <span className="font-mono text-xs text-amber-400/80 tabular-nums">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-2.5 text-[15px] font-semibold tracking-tight text-foreground">
              {t(`features.items.${key}.title`)}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {t(`features.items.${key}.description`)}
            </p>
          </div>
          <FeatureWidget feature={key} />
        </div>
      ))}
    </div>
  );
}
