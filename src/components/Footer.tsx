import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { LINKS } from '@/data/idwick';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-border bg-background">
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

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono">
          <Link to="/integrations" className="hover:text-foreground">
            {t('nav.integrations')}
          </Link>
          <Link to="/compare" className="hover:text-foreground">
            {t('nav.compare')}
          </Link>
          <Link to="/security" className="hover:text-foreground">
            {t('nav.security')}
          </Link>
          <Link to="/quickstart" className="hover:text-foreground">
            {t('nav.quickstart')}
          </Link>
          <Link to="/architecture" className="hover:text-foreground">
            {t('nav.architecture')}
          </Link>
          <Link to="/roadmap" className="hover:text-foreground">
            {t('nav.roadmap')}
          </Link>
          <a href={LINKS.docs} target="_blank" rel="noreferrer" className="hover:text-foreground">
            {t('footer.docs')}
          </a>
          <a href={LINKS.repo} target="_blank" rel="noreferrer" translate="no" className="hover:text-foreground">
            GitHub
          </a>
          <a href={LINKS.license} target="_blank" rel="noreferrer" translate="no" className="hover:text-foreground">
            MPL-2.0
          </a>
          <a href={LINKS.nvclab} target="_blank" rel="noreferrer" translate="no" className="hover:text-foreground">
            NvcLab
          </a>
          <a href={LINKS.status} target="_blank" rel="noreferrer" className="hover:text-foreground">
            {t('footer.status')}
          </a>
        </div>
      </div>
    </footer>
  );
}
