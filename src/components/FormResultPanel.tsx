import { useState } from 'react';
import { Check, Copy, Mail, AlertCircle } from 'lucide-react';
import type { FormSubmitResult } from '../lib/formSubmit';

export function FormResultPanel({ result }: { result: FormSubmitResult | null }) {
  const [copied, setCopied] = useState(false);

  if (!result) {
    return null;
  }

  const handleCopy = async () => {
    if (!result.summaryText) return;
    try {
      await navigator.clipboard.writeText(result.summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = result.summaryText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  if (result.mode === 'sent') {
    return (
      <div
        role="status"
        className="mt-5 flex items-start gap-3 rounded-[3px] border border-teal bg-teal/10 px-5 py-4 text-[14.5px] text-teal-dark"
      >
        <Check className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
        <p className="m-0">{result.message}</p>
      </div>
    );
  }

  if (result.mode === 'error') {
    return (
      <div
        role="alert"
        className="mt-5 space-y-4 rounded-[3px] border border-[#b43c3c] bg-[#b43c3c]/[0.08] px-5 py-4 text-[14.5px] text-[#8a2c2c]"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#b43c3c]" />
          <p className="m-0">{result.message}</p>
        </div>
        {(result.mailtoHref || result.summaryText) && (
          <div className="flex flex-wrap gap-3">
            {result.mailtoHref && (
              <a
                href={result.mailtoHref}
                className="inline-flex items-center gap-2 rounded-[3px] bg-ink px-4 py-2.5 text-[14px] font-semibold text-sand transition-colors hover:bg-ink-soft"
              >
                <Mail className="h-4 w-4" />
                Per E-Mail absenden
              </a>
            )}
            {result.summaryText && (
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[3px] border border-[#8a2c2c]/40 bg-white/70 px-4 py-2.5 text-[14px] font-semibold text-[#8a2c2c] transition-colors hover:bg-white"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Kopiert!' : 'Zusammenfassung kopieren'}
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      role="status"
      className="mt-5 space-y-4 rounded-[3px] border border-teal bg-sand-2 px-5 py-5 text-[14.5px] text-ink-soft"
    >
      <div className="flex items-start gap-3">
        <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
        <p className="m-0">{result.message}</p>
      </div>
      {result.summaryText && (
        <pre className="m-0 whitespace-pre-wrap rounded-[3px] border border-ink/10 bg-white px-4 py-3 font-body text-[13.5px] leading-relaxed text-ink">
          {result.summaryText}
        </pre>
      )}
      <div className="flex flex-wrap gap-3">
        {result.mailtoHref && (
          <a
            href={result.mailtoHref}
            className="inline-flex items-center gap-2 rounded-[3px] bg-leather px-5 py-2.5 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-leather-light"
          >
            <Mail className="h-4 w-4" />
            Per E-Mail absenden
          </a>
        )}
        {result.summaryText && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[3px] border border-teal px-4 py-2.5 text-[14px] font-semibold text-teal transition-colors hover:bg-teal/[0.08]"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Kopiert!' : 'Zusammenfassung kopieren'}
          </button>
        )}
      </div>
    </div>
  );
}
