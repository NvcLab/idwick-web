import { Check, Copy, Terminal } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

interface CodeBlockProps {
  title: string;
  code: string;
  preClassName?: string;
}

function renderLine(line: string) {
  const trimmed = line.trimStart();

  // Comments
  if (trimmed.startsWith('#')) {
    return <span className="text-zinc-400">{line}</span>;
  }

  // HTTP request line
  if (trimmed.startsWith('GET ') || trimmed.startsWith('Host:')) {
    const [head, ...rest] = line.split(' ');
    return (
      <>
        <span className="font-semibold text-amber-300">{head}</span>
        {rest.length > 0 && <span className="text-zinc-200"> {rest.join(' ')}</span>}
      </>
    );
  }

  // CLI command line
  if (trimmed.startsWith('idwick ')) {
    const [bin, sub, ...rest] = line.split(' ');
    return (
      <>
        <span className="text-amber-400">$ </span>
        <span className="font-semibold text-zinc-100">{bin}</span>{' '}
        <span className="text-amber-200">{sub}</span>
        {rest.length > 0 && <span className="text-zinc-300"> {rest.join(' ')}</span>}
      </>
    );
  }

  // JSON or YAML key: value
  const keyMatch = /^(\s*)("?[\w.-]+"?)(\s*:\s*)(.*)$/.exec(line);
  if (keyMatch) {
    const [, indent, key, sep, value] = keyMatch;
    const isJsonKey = key.startsWith('"');
    const commentIdx = !isJsonKey ? value.indexOf(' #') : -1;
    const mainVal = commentIdx >= 0 ? value.slice(0, commentIdx) : value;
    const comment = commentIdx >= 0 ? value.slice(commentIdx) : '';

    return (
      <>
        <span>{indent}</span>
        <span className={cn(isJsonKey ? 'text-amber-200' : 'text-sky-300')}>{key}</span>
        <span className="text-zinc-400">{sep}</span>
        <span className="text-emerald-300/90">{mainVal}</span>
        {comment && <span className="text-zinc-400">{comment}</span>}
      </>
    );
  }

  return <span className="text-zinc-200">{line}</span>;
}

export function CodeBlock({ title, code, preClassName }: CodeBlockProps) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const lines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-white/9 bg-linear-to-b from-card/90 to-[#0b0c11]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.075),0_14px_36px_-18px_rgba(0,0,0,0.75)]">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] bg-white/[0.025] px-3 py-2.5 sm:px-4">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
          <div className="hidden shrink-0 items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <span
            className="inline-flex min-w-0 items-center gap-1.5 font-mono text-xs text-muted-foreground"
            translate="no"
          >
            <Terminal className="size-3.5 shrink-0 text-amber-400/80" aria-hidden="true" />
            <span className="truncate">{title}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-live="polite"
          className="inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.09] bg-background/70 px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-amber-400/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-amber-400" aria-hidden="true" />
              <span className="text-amber-300">{t('common.copied')}</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden="true" />
              <span>{t('common.copy')}</span>
            </>
          )}
        </button>
      </div>

      <pre
        tabIndex={0}
        role="region"
        aria-label={title}
        data-no-swipe=""
        className={cn(
          'max-w-full touch-auto overflow-x-auto p-3 font-mono text-xs leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:p-4 sm:text-[13px]',
          preClassName,
        )}
      >
        <code translate="no" className="block min-w-max">
          {lines.map((line, index) => (
            <div key={index} className="flex gap-3 rounded px-1 hover:bg-white/[0.02] sm:gap-4">
              <span
                aria-hidden="true"
                className="w-5 shrink-0 select-none text-right text-zinc-600 tabular-nums"
              >
                {index + 1}
              </span>
              <span className="whitespace-pre">{renderLine(line)}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
