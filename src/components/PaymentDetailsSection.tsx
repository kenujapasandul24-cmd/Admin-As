import { Check, Copy, Landmark, Smartphone } from 'lucide-react';
import { useState } from 'react';
import type { StoreSettings } from '../config/storeConfig';
import type { Translations } from '../i18n/translations';
import { copyTextToClipboard } from '../utils/orderUtils';

interface PaymentDetailsSectionProps {
  settings: StoreSettings;
  t: Translations;
  onNotify: (message: string) => void;
}

export function PaymentDetailsSection({
  settings,
  t,
  onNotify,
}: PaymentDetailsSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleCopy(id: string, value: string) {
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setCopiedId(id);
      onNotify(t.payment.copiedSuccess);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr));
      }, 2400);
    } else {
      onNotify('Could not copy automatically. Please select and copy manually.');
    }
  }

  return (
    <div className="space-y-4">
      {/* Main header notice */}
      <div className="rounded-2xl border border-[#f5b82e]/50 bg-gradient-to-br from-[#120e07] via-[#0c0a09] to-[#1a1306] p-4 text-white shadow-lg shadow-black/25 sm:p-5">
        <p className="font-display text-base font-extrabold tracking-wide text-[#ffd166] sm:text-lg">
          ⚫️ {t.payment.title} ❤️‍🔥
        </p>
        <p className="mt-1.5 text-xs font-medium text-amber-100/90 sm:text-sm">
          ⭕️ {t.payment.subtitle}
        </p>
      </div>

      {/* BOC Bank Transfer Card */}
      <div className="overflow-hidden rounded-2xl border border-[#f5b82e]/45 bg-[#0b0a09] text-white shadow-xl shadow-black/20">
        {/* Bank of Ceylon branded header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#f5b82e]/25 bg-gradient-to-r from-[#f5b82e] via-[#eab308] to-[#ca8a04] px-4 py-3 text-[#09070e] sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#09070e] font-display text-xs font-black tracking-tight text-[#ffd166]">
              BOC
            </span>
            <div>
              <p className="font-display text-sm font-extrabold leading-tight sm:text-base">
                {t.payment.bocHeading}
              </p>
              <p className="text-[11px] font-semibold opacity-90">
                Bank of Ceylon · Sri Lanka
              </p>
            </div>
          </div>
          <Landmark className="h-5 w-5 shrink-0 opacity-85" aria-hidden="true" />
        </div>

        <div className="p-4 sm:p-5">
          <dl className="divide-y divide-white/10 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <dt className="text-xs font-medium text-zinc-400">{t.payment.accountNo}</dt>
              <dd className="font-mono-data text-lg font-extrabold tracking-wide text-[#ffd166]">
                {settings.bocBank.accountNumber}
              </dd>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <dt className="text-xs font-medium text-zinc-400">{t.payment.bank}</dt>
              <dd className="font-semibold text-white">{settings.bocBank.bankName}</dd>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <dt className="text-xs font-medium text-zinc-400">{t.payment.branch}</dt>
              <dd className="font-semibold text-white">{settings.bocBank.branch}</dd>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5">
              <dt className="text-xs font-medium text-zinc-400">{t.payment.accountName}</dt>
              <dd className="font-semibold text-white">{settings.bocBank.accountName}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => handleCopy('boc', settings.bocBank.accountNumber)}
            className={`mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold tracking-wide transition-all sm:text-sm ${
              copiedId === 'boc'
                ? 'border border-emerald-400/60 bg-emerald-600 text-white'
                : 'gold-cta'
            }`}
          >
            {copiedId === 'boc' ? (
              <>
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                {t.payment.copiedSuccess}
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                {t.payment.copyAccountNumber}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Dialog eZ Cash Card */}
      <div className="overflow-hidden rounded-2xl border border-rose-500/40 bg-[#0d0a0c] text-white shadow-xl shadow-black/20">
        {/* Dialog eZ Cash branded header */}
        <div className="flex items-center justify-between gap-3 border-b border-rose-500/25 bg-gradient-to-r from-[#dc2626] via-[#e11d48] to-[#f59e0b] px-4 py-3 text-white sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white font-display text-xs font-black text-[#dc2626]">
              eZ
            </span>
            <div>
              <p className="font-display text-sm font-extrabold leading-tight sm:text-base">
                {t.payment.ezCashHeading}
              </p>
              <p className="text-[11px] font-semibold text-white/90">
                Dialog Mobile Wallet Transfer
              </p>
            </div>
          </div>
          <Smartphone className="h-5 w-5 shrink-0 opacity-90" aria-hidden="true" />
        </div>

        <div className="divide-y divide-white/10 p-4 sm:p-5">
          {settings.ezCashNumbers.map((item, idx) => {
            const isCopied = copiedId === item.id;
            return (
              <div
                key={item.id}
                className="flex flex-col gap-2.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 font-mono-data text-xs font-bold text-[#ffd166]">
                    {idx + 1}
                  </span>
                  <span className="font-mono-data text-lg font-extrabold tracking-wide text-white">
                    {item.number}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.number)}
                  className={`inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-extrabold tracking-wide transition-all sm:w-auto sm:min-w-[172px] ${
                    isCopied
                      ? 'border border-emerald-400/60 bg-emerald-600 text-white'
                      : 'border border-[#f5b82e]/50 bg-[#1a1409] text-[#ffd166] hover:bg-[#f5b82e] hover:text-[#09070e]'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {t.payment.copiedSuccess}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {t.payment.copyNumber}
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Customer Payment Flow instructions before receipt upload */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-purple-500/20 dark:bg-[#120d22] sm:p-5">
        <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
          {t.payment.flowTitle}
        </h4>
        <ol className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-300">
          {t.payment.flowSteps.map((step, i) => (
            <li key={step} className="flex items-start gap-2">
              <span className="font-mono-data font-bold text-amber-600 dark:text-[#f5b82e]">
                {i + 1}.
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
