import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-lg rounded-lg border border-border bg-card p-8 text-center">
      <p className="font-mono text-sm font-semibold text-amber-400 tabular-nums">
        {t('notFound.code')}
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-foreground">{t('notFound.title')}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{t('notFound.description')}</p>
      <Link
        to="/"
        className="mt-6 inline-flex h-9 items-center gap-2 rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeft className="size-3.5 rtl:rotate-180" aria-hidden="true" />
        <span>{t('notFound.backHome')}</span>
      </Link>
    </div>
  );
}
