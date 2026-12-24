import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Image as ImageIcon,
  MessageCircle,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { StoreSettings } from '../config/storeConfig';
import {
  buildWhatsAppChatUrl,
  copyTextToClipboard,
  formatLkr,
  type PreparedOrder,
  shareOrderWithReceipt,
  type ShareOutcome,
} from '../utils/orderUtils';
import { ProductVisual } from './ProductVisual';

interface OrderHandoffModalProps {
  order: PreparedOrder;
  outcome: ShareOutcome;
  settings: StoreSettings;
  onOutcomeChange: (next: ShareOutcome) => void;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export function OrderHandoffModal({
  order,
  outcome,
  settings,
  onOutcomeChange,
  onClose,
  onNotify,
}: OrderHandoffModalProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [retrying, setRetrying] = useState(false);

  const whatsappUrl = buildWhatsAppChatUrl(settings.whatsappBusinessNumber, order.message);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  async function handleCopy(key: string, label: string, text: string) {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      onNotify(`${label} copied.`);
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 2200);
    } else {
      onNotify(`Could not copy ${label}. Select the text manually.`);
    }
  }

  async function handleRetryShare() {
    setRetrying(true);
    try {
      const nextOutcome = await shareOrderWithReceipt(order.slipFile, order.message);
      onOutcomeChange(nextOutcome);
    } finally {
      setRetrying(false);
    }
  }

  function handleDownloadSlip() {
    const link = document.createElement('a');
    link.href = order.slipPreviewUrl;
    link.download = order.slipFile.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onNotify('Payment slip saved for manual attachment.');
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/75 p-0 backdrop-blur-md sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="handoff-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-[28px] border border-purple-300/40 bg-white text-slate-900 shadow-2xl shadow-purple-950/40 dark:border-purple-500/35 dark:bg-[#0d0918] dark:text-white sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative top accent bar */}
        <div
          className="h-1.5 w-full bg-gradient-to-r from-purple-600 via-[#f5b82e] to-emerald-500"
          aria-hidden="true"
        />

        {/* Mobile drag handle */}
        <div
          className="mx-auto mt-2.5 h-1.5 w-11 rounded-full bg-slate-300 dark:bg-white/20 sm:hidden"
          aria-hidden="true"
        />

        {/* Sticky Sheet Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-slate-200/80 bg-white/95 px-5 pb-4 pt-3.5 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#0d0918]/95">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 font-mono-data text-[11px] font-bold text-amber-800 dark:bg-[#f5b82e]/15 dark:text-[#ffd166]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {order.orderId}
              </span>
              <span className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400">
                {order.createdAt}
              </span>
            </div>
            <h3
              id="handoff-modal-title"
              className="mt-1.5 font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              Send Order on WhatsApp
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close order share sheet"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5 sm:p-6">
          {/* Selected Order Summary Card */}
          <div className="relative overflow-hidden rounded-2xl border border-purple-200/80 bg-gradient-to-br from-purple-50 via-white to-amber-50/70 p-3.5 shadow-sm dark:border-purple-500/25 dark:from-[#1b1233] dark:via-[#120d22] dark:to-[#17110d]">
            <div className="flex items-center gap-3.5">
              <div className="flex h-16 w-[74px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-white/10">
                <ProductVisual
                  category={order.pkg.category}
                  tier={order.pkg.tier}
                  imagePath={order.pkg.imagePath}
                  alt={order.pkg.label}
                  className={order.pkg.imagePath ? 'h-full w-full' : 'h-14 w-16'}
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-base font-extrabold text-slate-900 dark:text-white">
                  {order.pkg.label}
                </p>
                <p className="mt-0.5 font-mono-data text-xs font-semibold text-slate-600 dark:text-zinc-300">
                  UID: <span className="text-purple-700 dark:text-purple-300">{order.playerUid}</span>
                  {order.verifiedPlayer?.nickname ? (
                    <span className="ml-1.5 text-emerald-600 dark:text-emerald-400">
                      · {order.verifiedPlayer.nickname}
                    </span>
                  ) : null}
                </p>
                <p className="mt-1 font-mono-data text-sm font-extrabold text-amber-700 dark:text-[#ffd166]">
                  LKR {formatLkr(order.pkg.priceLkr)}
                </p>
              </div>
            </div>
          </div>

          {/* Honest Share Status Banner */}
          {outcome.status === 'shared_with_file' && (
            <div className="flex gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs leading-relaxed text-emerald-900 dark:border-emerald-500/35 dark:bg-emerald-950/25 dark:text-emerald-100 sm:text-sm">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold">Share sheet completed</p>
                <p className="mt-0.5 text-emerald-800/90 dark:text-zinc-300">
                  Confirm you picked <strong>WhatsApp</strong>, sent to{' '}
                  <span className="font-mono-data font-bold">{settings.whatsappDisplayNumber}</span>
                  , checked the slip image, and tapped <strong>Send</strong>.
                </p>
              </div>
            </div>
          )}

          {outcome.status === 'cancelled' && (
            <div className="flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900 dark:border-amber-500/35 dark:bg-amber-950/25 dark:text-amber-100 sm:text-sm">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-[#f5b82e]"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold">Share cancelled — nothing was sent yet</p>
                <p className="mt-0.5 text-amber-800 dark:text-zinc-300">
                  Tap <strong>Share with Slip</strong> below to try again, or open WhatsApp directly.
                </p>
              </div>
            </div>
          )}

          {(outcome.status === 'unsupported' || outcome.status === 'failed') && (
            <div className="flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900 dark:border-amber-500/35 dark:bg-amber-950/25 dark:text-amber-100 sm:text-sm">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-[#f5b82e]"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold">Manual slip attachment required</p>
                <p className="mt-0.5 text-amber-800 dark:text-zinc-300">
                  Your receipt has <strong>not</strong> been sent yet. Tap{' '}
                  <strong>Open WhatsApp</strong> and attach your saved slip manually.
                </p>
              </div>
            </div>
          )}

          {/* Primary Action Buttons */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              disabled={retrying}
              onClick={handleRetryShare}
              className="gold-cta inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-extrabold tracking-wide shadow-lg shadow-amber-500/20 disabled:opacity-60"
            >
              <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              {retrying ? 'Opening Share…' : 'Share with Slip'}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3 text-sm font-extrabold text-[#052e16] shadow-lg shadow-emerald-600/25 transition-all hover:bg-[#22c55e] active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              Open WhatsApp
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
          </div>

          {/* Store WhatsApp Recipient Card */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/[0.08] dark:bg-[#140f24]">
            <div className="min-w-0">
              <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase dark:text-zinc-400">
                Send To WhatsApp
              </p>
              <p className="mt-0.5 font-mono-data text-lg font-extrabold tracking-wide text-slate-900 dark:text-white">
                {settings.whatsappDisplayNumber}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                handleCopy('number', 'WhatsApp number', settings.whatsappDisplayNumber)
              }
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-bold transition-all ${
                copiedKey === 'number'
                  ? 'border-emerald-400 bg-emerald-100 text-emerald-800 dark:border-emerald-500/50 dark:bg-emerald-950/40 dark:text-emerald-300'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.06] dark:text-zinc-100 dark:hover:bg-white/10'
              }`}
            >
              {copiedKey === 'number' ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedKey === 'number' ? 'Copied!' : 'Copy'}
            </button>
          </div>

          {/* Slip Preview Card */}
          <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-white/[0.08] dark:bg-[#140f24]">
            <img
              src={order.slipPreviewUrl}
              alt={`Payment slip for ${order.orderId}`}
              className="h-16 w-16 shrink-0 rounded-xl border border-slate-200 object-cover shadow-sm dark:border-white/10"
            />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-zinc-100">
                <ImageIcon className="h-3.5 w-3.5 shrink-0 text-purple-600 dark:text-purple-400" />
                <span className="truncate">{order.slipFile.name}</span>
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-zinc-400">
                Save this receipt if you need to attach it manually inside WhatsApp.
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadSlip}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-bold text-slate-800 transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.06] dark:text-zinc-100 dark:hover:bg-white/10"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Save
            </button>
          </div>

          {/* Prepared Order Message Ticket */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-white/[0.08] dark:bg-[#08060e]">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-100/80 px-4 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.03]">
              <p className="text-xs font-bold text-slate-700 dark:text-zinc-300">
                Prepared WhatsApp Message
              </p>
              <button
                type="button"
                onClick={() => handleCopy('message', 'Order message', order.message)}
                className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border px-2.5 text-xs font-bold transition-all ${
                  copiedKey === 'message'
                    ? 'border-emerald-400 bg-emerald-100 text-emerald-800 dark:border-emerald-500/50 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-white/12 dark:bg-white/[0.05] dark:text-zinc-200'
                }`}
              >
                {copiedKey === 'message' ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedKey === 'message' ? 'Copied!' : 'Copy Text'}
              </button>
            </div>
            <pre className="max-h-44 overflow-y-auto whitespace-pre-wrap px-4 py-3 font-mono-data text-[11px] leading-relaxed text-slate-800 dark:text-zinc-200 sm:text-xs">
              {order.message}
            </pre>
          </div>

          {/* 3-Step Quick Guide */}
          <ol className="grid grid-cols-1 gap-2 rounded-2xl border border-slate-200 bg-white p-3.5 text-xs text-slate-600 dark:border-white/[0.07] dark:bg-white/[0.02] dark:text-zinc-400">
            <li className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-600 text-[10px] font-extrabold text-white">
                1
              </span>
              <span>
                Tap <strong className="text-slate-900 dark:text-white">Share with Slip</strong> (or{' '}
                <strong className="text-slate-900 dark:text-white">Open WhatsApp</strong>).
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500 text-[10px] font-extrabold text-slate-950">
                2
              </span>
              <span>
                Choose store chat{' '}
                <strong className="font-mono-data text-slate-900 dark:text-[#ffd166]">
                  {settings.whatsappDisplayNumber}
                </strong>{' '}
                and make sure the slip image is attached.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-extrabold text-slate-950">
                3
              </span>
              <span>
                Manually tap <strong className="text-slate-900 dark:text-white">Send</strong> inside
                WhatsApp so we can verify your payment.
              </span>
            </li>
          </ol>

          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[46px] w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-200 dark:border-white/12 dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:bg-white/10"
          >
            Back to Store
          </button>
        </div>
      </div>
    </div>
  );
}
