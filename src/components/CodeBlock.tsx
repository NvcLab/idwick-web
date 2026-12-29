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

  if (trimmed.startsWith('#')) {
    return <span className="text-muted-foreground">{line}</span>;
  }

  if (trimmed.startsWith('GET ') || trimmed.startsWith('Host:')) {
    const [head, ...rest] = line.split(' ');
    return (
      <>
        <span className="font-semibold text-amber-300">{head}</span>
        {rest.length > 0 && <span className="text-foreground"> {rest.join(' ')}</span>}
      </>
    );
  }

  if (trimmed.startsWith('idwick ')) {
    const [bin, sub, ...rest] = line.split(' ');
    return (
      <>
        <span className="text-amber-400">$ </span>
        <span className="font-semibold text-foreground">{bin}</span>{' '}
        <span className="text-amber-200">{sub}</span>
        {rest.length > 0 && <span className="text-muted-foreground"> {rest.join(' ')}</span>}
      </>
    );
  }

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
        <span className="text-muted-foreground">{sep}</span>
        <span className="text-emerald-300">{mainVal}</span>
        {comment && <span className="text-muted-foreground">{comment}</span>}
      </>
    );
  }

  return <span className="text-foreground">{line}</span>;
}

export function CodeBlock({ title, code, preClassName }: CodeBlockProps) {
  const { t } = useTranslation();
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const lines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 1800);
    } catch {
      setCopyStatus('error');
    }
  };

  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex items-center justify-between gap-2 border-b border-border bg-secondary/40 px-3 py-2 sm:px-4">
        <span
          className="inline-flex min-w-0 items-center gap-1.5 font-mono text-xs text-muted-foreground"
          translate="no"
        >
          <Terminal className="size-3.5 shrink-0 text-amber-400" aria-hidden="true" />
          <span className="truncate">{title}</span>
        </span>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-amber-400/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {copyStatus === 'copied' ? (
            <>
              <Check className="size-3.5 text-amber-400" aria-hidden="true" />
              <span className="text-amber-300">{t('common.copied')}</span>
            </>
          ) : copyStatus === 'error' ? (
            <span className="text-destructive">{t('common.copyFailed')}</span>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden="true" />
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

      <pre
        dir="ltr"
        tabIndex={0}
        role="region"
        aria-label={title}
        className={cn(
          'max-w-full overflow-x-auto p-3 font-mono text-xs leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:p-4 sm:text-[13px]',
          preClassName,
        )}
      >
        <code translate="no" className="block min-w-max">
          {lines.map((line, index) => (
            <div key={index} className="flex gap-3 rounded px-1 hover:bg-secondary/30 sm:gap-4">
              <span
                aria-hidden="true"
                className="w-5 shrink-0 select-none text-end text-muted-foreground/60 tabular-nums"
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
