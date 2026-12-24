import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  ExternalLink,
  Info,
  Share2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { StoreSettings } from '../config/storeConfig';
import {
  buildWhatsAppChatUrl,
  copyTextToClipboard,
  type PreparedOrder,
  shareOrderWithReceipt,
  type ShareOutcome,
} from '../utils/orderUtils';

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
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="handoff-modal-title"
    >
      <div className="animate-modal-enter max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-purple-500/35 bg-[#100b1e] shadow-2xl shadow-purple-950/50 sm:rounded-2xl">
        <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-white/15 sm:hidden" aria-hidden="true" />
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#100b1e]/95 px-5 py-4 backdrop-blur">
          <div className="min-w-0">
            <p className="font-mono-data text-xs font-semibold text-[#f5b82e]">
              Order ID: {order.orderId}
            </p>
            <h3 id="handoff-modal-title" className="mt-0.5 font-display text-xl font-extrabold text-white">
              Send Order on WhatsApp
            </h3>
            <p className="mt-1 text-xs text-zinc-300">
              {order.verifiedPlayer ? (
                <>
                  Verified Player:{' '}
                  <strong className="text-emerald-400">{order.verifiedPlayer.nickname}</strong>{' '}
                  · <span className="font-mono-data">UID {order.verifiedPlayer.uid}</span>
                  {order.verifiedPlayer.region ? ` · ${order.verifiedPlayer.region}` : ''}
                  {typeof order.verifiedPlayer.level === 'number'
                    ? ` · Lv. ${order.verifiedPlayer.level}`
                    : ''}
                </>
              ) : (
                <>
                  Free Fire Player UID:{' '}
                  <strong className="font-mono-data text-white">{order.playerUid}</strong>
                </>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order summary"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          {/* Honest share outcome banner (never claims delivery/approval) */}
          {outcome.status === 'shared_with_file' && (
            <div className="flex gap-3 rounded-xl border border-purple-400/35 bg-purple-950/35 p-4 text-sm text-zinc-100">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#f5b82e]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">Share sheet completed</p>
                <p className="mt-1 leading-relaxed text-zinc-300">
                  We cannot confirm whether WhatsApp sent your message. Please make sure you
                  selected <strong className="text-white">WhatsApp</strong>, chose our store
                  number{' '}
                  <span className="font-mono-data text-[#ffd166]">
                    {settings.whatsappDisplayNumber}
                  </span>
                  , confirmed the payment slip was attached, and tapped{' '}
                  <strong className="text-white">Send</strong>.
                </p>
              </div>
            </div>
          )}

          {outcome.status === 'cancelled' && (
            <div className="flex gap-3 rounded-xl border border-amber-500/35 bg-amber-950/25 p-4 text-sm text-zinc-100">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#f5b82e]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">Share cancelled — nothing was sent</p>
                <p className="mt-1 leading-relaxed text-zinc-300">
                  Your order details and payment slip are still ready below. Tap{' '}
                  <strong className="text-white">Share Again with Slip</strong> to reopen the
                  share sheet, or follow the manual steps.
                </p>
              </div>
            </div>
          )}

          {(outcome.status === 'unsupported' || outcome.status === 'failed') && (
            <div className="flex gap-3 rounded-xl border border-amber-500/35 bg-amber-950/25 p-4 text-sm text-zinc-100">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#f5b82e]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">
                  Manual slip attachment needed
                </p>
                <p className="mt-1 leading-relaxed text-zinc-300">
                  {outcome.reason} Your receipt has <strong className="text-white">not</strong>{' '}
                  been sent yet. Use the steps below to send your order message and attach the
                  payment slip manually inside WhatsApp.
                </p>
              </div>
            </div>
          )}

          {/* Configured Business Number with one-tap copy */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#090710] px-4 py-3">
            <div>
              <p className="text-xs text-zinc-400">Send to Store WhatsApp Number</p>
              <p className="mt-0.5 font-mono-data text-base font-semibold text-white">
                {settings.whatsappDisplayNumber}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                handleCopy('number', 'Business WhatsApp number', settings.whatsappDisplayNumber)
              }
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/12 px-3.5 text-xs font-semibold text-zinc-200 transition-colors hover:bg-white/5"
            >
              {copiedKey === 'number' ? (
                <Check className="h-3.5 w-3.5 text-[#f5b82e]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedKey === 'number' ? 'Copied' : 'Copy Number'}
            </button>
          </div>

          {/* Primary actions */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              disabled={retrying}
              onClick={handleRetryShare}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#f5b82e] px-4 py-2.5 text-sm font-bold text-[#07060b] transition-colors hover:bg-[#ffd166] disabled:opacity-60"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              {retrying ? 'Opening…' : 'Share Again with Slip'}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-purple-400/40 bg-purple-900/30 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-purple-900/50"
            >
              Open WhatsApp Chat
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Prepared Order Message */}
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-zinc-300">Prepared WhatsApp Message</p>
              <button
                type="button"
                onClick={() => handleCopy('message', 'Order message', order.message)}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/10 px-2.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/5"
              >
                {copiedKey === 'message' ? (
                  <Check className="h-3.5 w-3.5 text-[#f5b82e]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedKey === 'message' ? 'Copied' : 'Copy Message'}
              </button>
            </div>
            <pre className="whitespace-pre-wrap rounded-xl border border-white/[0.08] bg-[#08060e] p-4 font-mono-data text-xs leading-relaxed text-zinc-200">
              {order.message}
            </pre>
          </div>

          {/* Payment slip preview & download fallback */}
          <div className="flex flex-col gap-3 rounded-xl border border-white/[0.08] bg-[#08060e] p-3.5 sm:flex-row sm:items-center">
            <img
              src={order.slipPreviewUrl}
              alt={`Payment slip for ${order.orderId}`}
              className="h-24 w-full rounded-lg border border-white/10 object-cover sm:h-20 sm:w-20 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">{order.slipFile.name}</p>
              <p className="mt-0.5 text-xs text-zinc-400">
                Manual fallback: tap Open WhatsApp Chat, then attach this saved image before
                pressing Send.
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadSlip}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-white/12 px-3.5 text-xs font-semibold text-zinc-200 transition-colors hover:bg-white/5 shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Save Slip
            </button>
          </div>

          {/* Manual fallback checklist */}
          <ol className="space-y-2 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-zinc-400">
            <li>
              <strong className="text-zinc-200">1.</strong> If direct sharing attached only the
              slip or did not open WhatsApp, tap <strong className="text-zinc-200">Open WhatsApp Chat</strong> above.
            </li>
            <li>
              <strong className="text-zinc-200">2.</strong> Verify the pre-filled message matches
              your Order ID (<span className="font-mono-data text-zinc-200">{order.orderId}</span>).
            </li>
            <li>
              <strong className="text-zinc-200">3.</strong> Attach your bank transfer payment slip
              image in the chat and manually press <strong className="text-zinc-200">Send</strong>.
            </li>
          </ol>

          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[44px] w-full items-center justify-center rounded-lg border border-white/12 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/5"
          >
            Back to Store
          </button>
        </div>
      </div>
    </div>
  );
}
