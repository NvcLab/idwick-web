import { Check, Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { COMPARE_ROWS } from '@/data/idwick';

export function ComparePage() {
  const { t } = useTranslation();
  const chooseItems = t('compare.chooseItems', { returnObjects: true }) as string[];
  const otherItems = t('compare.otherItems', { returnObjects: true }) as string[];

  return (
    <div className="space-y-10">
      <header className="max-w-3xl space-y-2">
        <p className="font-mono text-xs text-amber-400">{t('compare.eyebrow')}</p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {t('compare.title')}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t('compare.subtitle')}
        </p>
      </header>

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-start text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/40 text-xs">
                <th scope="col" className="px-4 py-3 text-start font-medium text-muted-foreground">
                  {t('compare.colMetric')}
                </th>
                <th scope="col" translate="no" className="px-4 py-3 text-start font-mono font-semibold text-amber-300">
                  idwick
                </th>
                <th scope="col" translate="no" className="px-4 py-3 text-start font-mono font-medium text-foreground">
                  Keycloak
                </th>
                <th scope="col" translate="no" className="px-4 py-3 text-start font-mono font-medium text-foreground">
                  Authentik
                </th>
                <th scope="col" translate="no" className="px-4 py-3 text-start font-mono font-medium text-foreground">
                  Ory
                </th>
                <th scope="col" translate="no" className="px-4 py-3 text-start font-mono font-medium text-foreground">
                  Logto
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-mono text-xs">
              {COMPARE_ROWS.map((row) => (
                <tr key={row.key} className="hover:bg-secondary/20">
                  <th scope="row" className="px-4 py-3 text-start font-sans text-sm font-medium text-foreground">
                    {t(`compare.rows.${row.key}`)}
                  </th>
                  <td translate="no" className="px-4 py-3 font-medium text-amber-200 tabular-nums">
                    {row.idwick}
                  </td>
                  <td translate="no" className="px-4 py-3 text-muted-foreground tabular-nums">
                    {row.keycloak}
                  </td>
                  <td translate="no" className="px-4 py-3 text-muted-foreground tabular-nums">
                    {row.authentik}
                  </td>
                  <td translate="no" className="px-4 py-3 text-muted-foreground tabular-nums">
                    {row.ory}
                  </td>
                  <td translate="no" className="px-4 py-3 text-muted-foreground tabular-nums">
                    {row.logto}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="rounded-lg border border-border bg-card p-6">
          <h2 className="text-base font-semibold text-foreground">{t('compare.chooseTitle')}</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {chooseItems.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 size-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-border bg-card p-6">
          <h2 className="text-base font-semibold text-foreground">{t('compare.otherTitle')}</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {otherItems.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Info className="mt-0.5 size-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
