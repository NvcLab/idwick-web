import { Check, KeyRound, Lock, Shield, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

type FlowTab = 'signin' | 'token' | 'forward' | 'sessions';

export function AuthFlowSandbox() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<FlowTab>('signin');
  const [sessionRevoked, setSessionRevoked] = useState(false);

  return (
    <section className="space-y-5 border-t border-border pt-12">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="max-w-2xl space-y-1.5">
          <p className="font-mono text-xs text-amber-400">{t('sandbox.eyebrow')}</p>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            {t('sandbox.title')}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t('sandbox.subtitle')}
          </p>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          {t('sandbox.sampleNote')}
        </span>
      </div>

      <div
        role="tablist"
        aria-label={t('sandbox.eyebrow')}
        className="flex flex-wrap gap-1 rounded-lg border border-border bg-card p-1"
      >
        {(['signin', 'token', 'forward', 'sessions'] as const).map((key) => {
          const active = tab === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(key)}
              className={cn(
                'rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                active
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
              )}
            >
              {t(`sandbox.tabs.${key}`)}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-2">
        {tab === 'signin' && (
          <>
            <div className="bg-card p-6">
              <div className="mx-auto max-w-sm space-y-4 rounded-md border border-border bg-background p-5">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-sm font-semibold text-foreground">
                    {t('sandbox.signin.heading')}
                  </span>
                  <span translate="no" className="font-mono text-[11px] text-amber-300">
                    /login
                  </span>
                </div>

                <div className="flex items-center justify-center gap-2 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground">
                  <KeyRound className="size-3.5" aria-hidden="true" />
                  <span>{t('sandbox.signin.passkey')}</span>
                </div>

                <div className="space-y-2 border-t border-border pt-3">
                  <span className="block font-mono text-[11px] text-muted-foreground">
                    {t('sandbox.signin.emailLabel')}
                  </span>
                  <div
                    translate="no"
                    className="flex items-center justify-between rounded border border-input bg-card px-3 py-2 font-mono text-xs text-foreground"
                  >
                    <span>alice@example.com</span>
                    <Lock className="size-3 text-muted-foreground" aria-hidden="true" />
                  </div>
                  <div className="rounded border border-border bg-secondary px-3 py-1.5 text-center text-xs font-medium text-foreground">
                    {t('sandbox.signin.emailBtn')}
                  </div>
                </div>

                <div className="space-y-2 border-t border-border pt-3">
                  <span className="block font-mono text-[11px] text-muted-foreground">
                    {t('sandbox.signin.providersLabel')}
                  </span>
                  <div translate="no" className="grid grid-cols-4 gap-1.5 font-mono text-[11px]">
                    {['Google', 'GitHub', 'Telegram', 'Apple'].map((p) => (
                      <span
                        key={p}
                        className="rounded border border-border bg-card py-1.5 text-center text-foreground"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card p-6">
              <p className="font-mono text-xs text-muted-foreground">
                {t('sandbox.signin.traceTitle')}
              </p>
              <pre
                dir="ltr"
                translate="no"
                className="mt-3 overflow-x-auto rounded-md border border-border bg-background p-4 font-mono text-xs leading-relaxed text-foreground"
              >
{`POST /api/v1/auth/webauthn/authenticate/finish
Host: auth.example.com

HTTP/1.1 200 OK
Set-Cookie: idwick_session=...; HttpOnly; Secure; SameSite=Lax

{
  "user_id": "0195c2a8-7d1e-7a00-8b2f-4e9c1a2d3f01",
  "amr": ["hwk", "uv"],
  "acr": "urn:idwick:aal:2",
  "next_url": "/oauth/authorize?client_id=grafana&code_challenge_method=S256"
}`}
              </pre>
            </div>
          </>
        )}

        {tab === 'token' && (
          <>
            <div className="bg-card p-6">
              <p className="font-mono text-xs text-muted-foreground">
                {t('sandbox.token.leftTitle')}
              </p>
              <pre
                dir="ltr"
                translate="no"
                className="mt-3 overflow-x-auto rounded-md border border-border bg-background p-4 font-mono text-xs leading-relaxed text-foreground"
              >
{`POST /oauth/token HTTP/1.1
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code
&code=ac_single_use_getdel_token
&client_id=grafana
&code_verifier=dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk
&redirect_uri=https://grafana.example.com/login/generic_oauth`}
              </pre>
            </div>

            <div className="bg-card p-6">
              <p className="font-mono text-xs text-muted-foreground">
                {t('sandbox.token.rightTitle')}
              </p>
              <pre
                dir="ltr"
                translate="no"
                className="mt-3 overflow-x-auto rounded-md border border-border bg-background p-4 font-mono text-xs leading-relaxed text-emerald-300"
              >
{`// Header: { "alg": "EdDSA", "typ": "JWT", "kid": "ed25519-2026-12" }
{
  "iss": "https://auth.example.com",
  "sub": "0195c2a8-7d1e-7a00-8b2f-4e9c1a2d3f01",
  "aud": "grafana",
  "sid": "0195c2a9-14b0-7b12-90ab-8f12c3d4e5f6",
  "amr": ["hwk", "uv"],
  "acr": "urn:idwick:aal:2",
  "roles": ["admin"],
  "exp": 1798590000
}`}
              </pre>
            </div>
          </>
        )}

        {tab === 'forward' && (
          <>
            <div className="bg-card p-6">
              <p className="font-mono text-xs text-muted-foreground">
                {t('sandbox.forward.leftTitle')}
              </p>
              <pre
                dir="ltr"
                translate="no"
                className="mt-3 overflow-x-auto rounded-md border border-border bg-background p-4 font-mono text-xs leading-relaxed text-foreground"
              >
{`GET /api/v1/auth/forward?mode=redirect HTTP/1.1
Host: idwick:8080
X-Forwarded-Proto: https
X-Forwarded-Host: grafana.example.com
X-Forwarded-Uri: /dashboards
Cookie: idwick_session=<redacted>`}
              </pre>
            </div>

            <div className="bg-card p-6">
              <p className="font-mono text-xs text-muted-foreground">
                {t('sandbox.forward.rightTitle')}
              </p>
              <pre
                dir="ltr"
                translate="no"
                className="mt-3 overflow-x-auto rounded-md border border-border bg-background p-4 font-mono text-xs leading-relaxed text-amber-200"
              >
{`HTTP/1.1 200 OK
X-Idwick-User-Id: 0195c2a8-7d1e-7a00-8b2f-4e9c1a2d3f01
X-Idwick-Username: alice
X-Idwick-Email: alice@example.com
X-Idwick-Role: admin
Cache-Control: no-store`}
              </pre>
            </div>
          </>
        )}

        {tab === 'sessions' && (
          <>
            <div className="space-y-4 bg-card p-6">
              <p className="font-mono text-xs text-muted-foreground">
                {t('sandbox.sessions.leftTitle')}
              </p>

              <div className="rounded-md border border-border bg-background p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p translate="no" className="font-mono text-xs font-semibold text-foreground">
                      Firefox · Linux · Berlin, DE (offline .mmdb)
                    </p>
                    <p translate="no" className="mt-1 font-mono text-[11px] text-muted-foreground tabular-nums">
                      sid: 0195c2a9...e5f6 · IP: 198.51.100.0/24
                    </p>
                  </div>

                  <span
                    className={cn(
                      'inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[11px]',
                      sessionRevoked
                        ? 'border-destructive/40 bg-destructive/10 text-destructive'
                        : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
                    )}
                  >
                    {sessionRevoked ? (
                      <Shield className="size-3" aria-hidden="true" />
                    ) : (
                      <ShieldCheck className="size-3" aria-hidden="true" />
                    )}
                    {sessionRevoked
                      ? t('sandbox.sessions.revokedBadge')
                      : t('sandbox.sessions.activeBadge')}
                  </span>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setSessionRevoked((prev) => !prev)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-3 font-mono text-xs text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Check className="size-3.5 text-amber-400" aria-hidden="true" />
                    <span>{t('sandbox.sessions.revokeBtn')}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-card p-6">
              <p className="font-mono text-xs text-muted-foreground">
                {t('sandbox.sessions.rightTitle')}
              </p>
              <pre
                dir="ltr"
                translate="no"
                className="mt-3 overflow-x-auto rounded-md border border-border bg-background p-4 font-mono text-xs leading-relaxed text-foreground"
              >
{sessionRevoked
  ? `event: session_revoked
data: {"sid":"0195c2a9...e5f6","reason":"user_revoked"}

// POST /oauth/introspect -> { "active": false }
// Outbox Back-Channel Logout queued via tokio::sync::Notify`
  : `event: connected
data: {"sid":"0195c2a9...e5f6","aal":"urn:idwick:aal:2"}

// Stream idle (Cache-Control: no-store, X-Accel-Buffering: no)
// Click "Revoke session" to simulate instant SSE kickout`}
              </pre>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
