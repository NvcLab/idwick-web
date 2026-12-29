import { Check, Copy, Terminal } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { HERO_COMMANDS, type HeroCommandKey } from '@/data/idwick';
import { cn } from '@/lib/utils';

export function HeroCommandBar() {
  const { t } = useTranslation();
  const [activeKey, setActiveKey] = useState<HeroCommandKey>('docker');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const active = HERO_COMMANDS.find((c) => c.key === activeKey) ?? HERO_COMMANDS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.command);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 1800);
    } catch {
      setCopyStatus('error');
    }
  };

  return (
    <div className="mt-6 max-w-xl overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border bg-secondary/40 px-2.5 py-1.5">
        <div
          role="tablist"
          aria-label={t('nav.quickCommandsLabel')}
          className="flex items-center gap-1"
        >
          {HERO_COMMANDS.map((item) => {
            const isSelected = item.key === activeKey;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveKey(item.key);
                  setCopyStatus('idle');
                }}
                translate="no"
                className={cn(
                  'rounded px-2.5 py-1 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isSelected
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded border border-border bg-background px-2 py-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {copyStatus === 'copied' ? (
            <>
              <Check className="size-3 text-amber-400" aria-hidden="true" />
              <span className="text-amber-300">{t('common.copied')}</span>
            </>
          ) : copyStatus === 'error' ? (
            <span className="text-destructive">{t('common.copyFailed')}</span>
          ) : (
            <>
              <Copy className="size-3" aria-hidden="true" />
              <span>{t('common.copy')}</span>
            </>
          )}
        </button>
      </div>

      <div role="status" aria-live="polite" className="sr-only">
        {copyStatus === 'copied'
          ? t('common.copied')
          : copyStatus === 'error'
            ? t('common.copyFailed')
            : ''}
      </div>

      <div dir="ltr" className="flex items-center gap-2.5 overflow-x-auto px-3.5 py-3 font-mono text-xs sm:text-[13px]">
        <Terminal className="size-3.5 shrink-0 text-amber-400" aria-hidden="true" />
        <code translate="no" className="whitespace-nowrap text-foreground">
          <span className="select-none text-amber-400">$ </span>
          {active.command}
        </code>
      </div>
    </div>
  );
}
