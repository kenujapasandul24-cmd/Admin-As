import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { StoreSettings } from '../config/storeConfig';

export type LegalTab = 'instructions' | 'privacy' | 'terms';

interface LegalModalProps {
  activeTab: LegalTab;
  settings: StoreSettings;
  onTabChange: (tab: LegalTab) => void;
  onClose: () => void;
}

const TABS: { id: LegalTab; label: string }[] = [
  { id: 'instructions', label: 'Order Instructions' },
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms & Conditions' },
];

export function LegalModal({ activeTab, settings, onTabChange, onClose }: LegalModalProps) {
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="animate-modal-enter flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl dark:border-purple-500/30 dark:bg-[#100b1e] sm:rounded-2xl">
        <div
          className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-white/15 sm:hidden"
          aria-hidden="true"
        />
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-white/[0.08] sm:px-6">
          <h3
            id="legal-modal-title"
            className="font-display text-lg font-bold text-slate-900 dark:text-white"
          >
            Store Policies &amp; Instructions
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-slate-200 bg-slate-50 px-4 py-2 dark:border-white/[0.08] dark:bg-[#0a0812] sm:px-6">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`min-h-[40px] rounded-lg px-3.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                activeTab === tab.id
                  ? 'bg-amber-500/20 text-amber-800 dark:bg-[#1c1630] dark:text-[#f5b82e]'
                  : 'text-slate-600 hover:bg-slate-200/70 dark:text-zinc-400 dark:hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="overflow-y-auto px-5 py-5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300 sm:px-6 sm:py-6 space-y-5">
          {activeTab === 'instructions' && (
            <>
              <div>
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  1. Selecting the Right Package
                </h4>
                <p className="mt-1.5">
                  Choose from Diamonds, Membership Packages, Level Up Passes, Profile Likes, or
                  EVO Access. Tap <strong>BUY NOW</strong> on any card to load it directly into
                  checkout.
                </p>
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  2. Making Payment (BOC or Dialog eZ Cash)
                </h4>
                <p className="mt-1.5">
                  Use ONLY the official details shown on the checkout page:{' '}
                  <strong>{settings.bocBank.bankName}</strong> · Account{' '}
                  <span className="font-mono-data">{settings.bocBank.accountNumber}</span> (
                  {settings.bocBank.branch}, {settings.bocBank.accountName}), or Dialog eZ Cash:{' '}
                  <span className="font-mono-data">
                    {settings.ezCashNumbers.map((n) => n.number).join(' / ')}
                  </span>
                  . Keep your payment receipt clear and complete.
                </p>
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  3. Verifying Your Free Fire Player UID
                </h4>
                <p className="mt-1.5">
                  Open Free Fire, copy your numeric Player UID under your nickname, choose your
                  region (SG for most Sri Lanka accounts), and click <strong>VERIFY UID</strong>.
                  We never ask for your account password or OTP.
                </p>
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  4. Sharing Your Order on WhatsApp
                </h4>
                <p className="mt-1.5">
                  Tap <strong>ORDER NOW</strong> to generate your unique Order ID and open your
                  device share sheet with both the message and payment receipt attached. Select
                  WhatsApp, pick <span className="font-mono-data">{settings.whatsappDisplayNumber}</span>,
                  and manually press <strong>Send</strong>.
                </p>
              </div>
            </>
          )}

          {activeTab === 'privacy' && (
            <>
              <div>
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Information Processed in Your Browser
                </h4>
                <p className="mt-1.5">
                  {settings.storeName} does not store your payment slip images on our servers or
                  send orders through an automated WhatsApp API. Your Player UID, WhatsApp
                  number, and receipt stay in your browser until you share them via WhatsApp.
                </p>
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Local Preferences
                </h4>
                <p className="mt-1.5">
                  Theme choice (Dark / Light), language (English / Sinhala), and any inline
                  edited prices are saved only in your device&apos;s local browser storage.
                </p>
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  No Game Credentials Collected
                </h4>
                <p className="mt-1.5">
                  We never ask for Free Fire passwords, Facebook/Google logins, or OTP codes.
                </p>
              </div>
            </>
          )}

          {activeTab === 'terms' && (
            <>
              <div>
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  1. Manual Verification Policy
                </h4>
                <p className="mt-1.5">
                  Submitting an order generates a WhatsApp message and Order ID but does not
                  automatically approve payment. Orders are processed only after manual receipt
                  and bank/eZ Cash verification during support hours ({settings.supportHours}).
                </p>
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  2. Accuracy of Player UID
                </h4>
                <p className="mt-1.5">
                  Customers must verify their exact numeric Player UID before transferring funds.
                  Completed top-ups cannot be reversed or moved to another account.
                </p>
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  3. Fraudulent or Duplicate Slips
                </h4>
                <p className="mt-1.5">
                  Edited, forged, or previously submitted payment receipts will be rejected
                  immediately.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="border-t border-slate-200 px-5 py-3.5 dark:border-white/[0.08] sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[42px] w-full items-center justify-center rounded-lg bg-slate-100 text-sm font-semibold text-slate-800 hover:bg-slate-200 dark:bg-[#1c1630] dark:text-white dark:hover:bg-[#271f42]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
