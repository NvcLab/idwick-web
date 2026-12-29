import { ArrowUpRight, BookOpen, Check, Shield } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CRYPTO_PRIMITIVES, LINKS, SECURITY_INVARIANTS } from '@/data/idwick';

export function SecurityPage() {
  const { t } = useTranslation();
  const privacyItems = t('securityPage.privacyItems', { returnObjects: true }) as string[];

  return (
    <div className="space-y-12">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs text-amber-400">{t('securityPage.eyebrow')}</p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {t('securityPage.title')}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t('securityPage.subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={LINKS.docsSecurity}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-card px-3 font-mono text-xs text-foreground hover:bg-secondary"
          >
            <BookOpen className="size-3.5 text-amber-400" aria-hidden="true" />
            <span>{t('securityPage.readDocs')}</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <a
            href={LINKS.security}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3 font-mono text-xs font-semibold text-primary-foreground hover:bg-amber-300"
          >
            <span>{t('securityPage.readPolicy')}</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* Cryptographic Primitives Table */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          {t('securityPage.cryptoTitle')}
        </h2>
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/40 text-xs text-muted-foreground">
                  <th scope="col" className="px-4 py-2.5 text-start font-medium">
                    {t('securityPage.colArea')}
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-start font-medium">
                    {t('securityPage.colPrimitive')}
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-start font-medium">
                    {t('securityPage.colNotes')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {CRYPTO_PRIMITIVES.map((row) => (
                  <tr key={row.area} translate="no" className="hover:bg-secondary/20">
                    <td className="px-4 py-3 font-medium text-foreground">{row.area}</td>
                    <td className="px-4 py-3 font-mono text-xs text-amber-300">{row.primitive}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Protocol Invariants */}
      <section className="space-y-4 border-t border-border pt-10">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          {t('securityPage.invariantsTitle')}
        </h2>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {SECURITY_INVARIANTS.map((key) => (
            <article key={key} className="bg-card p-5">
              <div className="flex items-center gap-2">
                <Check className="size-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-foreground">
                  {t(`architecture.security.${key}.title`)}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t(`architecture.security.${key}.description`)}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Privacy & Compliance */}
      <section className="rounded-lg border border-border bg-card p-6">
        <div className="flex items-center gap-2">
          <Shield className="size-4 text-emerald-400" aria-hidden="true" />
          <h2 className="text-base font-semibold text-foreground">
            {t('securityPage.privacyTitle')}
          </h2>
        </div>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          {privacyItems.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
