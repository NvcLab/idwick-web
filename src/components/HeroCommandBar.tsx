import { Check, Copy, Terminal } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { HERO_COMMANDS, type HeroCommandKey } from '@/data/idwick';
import { cn } from '@/lib/utils';

export function HeroCommandBar() {
  const { t } = useTranslation();
  const [activeKey, setActiveKey] = useState<HeroCommandKey>('docker');
  const [copied, setCopied] = useState(false);

  const active = HERO_COMMANDS.find((c) => c.key === activeKey) ?? HERO_COMMANDS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="mt-7 max-w-xl overflow-hidden rounded-xl border border-white/[0.1] bg-[#0b0c11]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-2.5 py-1.5">
        <div role="tablist" aria-label="Quick start commands" className="flex items-center gap-1">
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
                  setCopied(false);
                }}
                translate="no"
                className={cn(
                  'rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isSelected
                    ? 'bg-white/[0.1] text-foreground'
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
          aria-live="polite"
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {copied ? (
            <>
              <Check className="size-3 text-amber-400" aria-hidden="true" />
              <span className="text-amber-300">{t('common.copied')}</span>
            </>
          ) : (
            <>
              <Copy className="size-3" aria-hidden="true" />
              <span>{t('common.copy')}</span>
            </>
          )}
        </button>
      </div>

      <div className="flex items-center gap-2.5 overflow-x-auto px-3.5 py-3 font-mono text-xs sm:text-[13px]">
        <Terminal className="size-3.5 shrink-0 text-amber-400" aria-hidden="true" />
        <code translate="no" className="whitespace-nowrap text-zinc-200">
          <span className="select-none text-amber-400/90">$ </span>
          {active.command}
        </code>
      </div>
    </div>
  );
}
