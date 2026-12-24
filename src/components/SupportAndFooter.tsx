import { Check, Clock, Copy, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import type { StoreSettings } from '../config/storeConfig';
import type { Language, Translations } from '../i18n/translations';
import { buildWhatsAppChatUrl, copyTextToClipboard } from '../utils/orderUtils';
import type { LegalTab } from './LegalModal';
import { PWAInstallButton } from './PWAInstallButton';

interface SupportAndFooterProps {
  settings: StoreSettings;
  t: Translations;
  language: Language;
  onOpenLegal: (tab: LegalTab) => void;
  onNotify: (message: string) => void;
}

export function SupportAndFooter({
  settings,
  t,
  language,
  onOpenLegal,
  onNotify,
}: SupportAndFooterProps) {
  const [copiedNumber, setCopiedNumber] = useState(false);

  const supportWhatsAppUrl = buildWhatsAppChatUrl(
    settings.whatsappBusinessNumber,
    `Hello ${settings.storeName}, I need help with a Free Fire top-up order.`
  );

  async function handleCopyNumber() {
    const ok = await copyTextToClipboard(settings.whatsappDisplayNumber);
    if (ok) {
      setCopiedNumber(true);
      onNotify(t.payment.copiedSuccess);
      window.setTimeout(() => setCopiedNumber(false), 2000);
    }
  }

  return (
    <>
      <section
        id="contact"
        className="scroll-mt-16 border-t border-slate-200 bg-slate-100/75 py-12 dark:border-purple-500/15 dark:bg-[#090712] sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-wider text-amber-700 uppercase dark:text-[#f5b82e]">
                {t.support.kicker}
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {t.support.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                {t.support.description}
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href={supportWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-cta inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-extrabold"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {t.support.chatWhatsapp}
                </a>
                <button
                  type="button"
                  onClick={handleCopyNumber}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-purple-500/25 dark:bg-[#120d22] dark:text-zinc-200 dark:hover:bg-purple-900/25"
                >
                  {copiedNumber ? (
                    <Check className="h-4 w-4 text-emerald-600 dark:text-[#f5b82e]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  {copiedNumber ? t.support.copied : t.support.copyNumber}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7 sm:gap-4">
              <div className="gaming-card rounded-2xl p-4 sm:p-5">
                <MessageCircle className="h-5 w-5 text-amber-600 dark:text-[#f5b82e]" aria-hidden="true" />
                <h3 className="mt-2.5 font-display text-base font-bold text-slate-900 dark:text-white">
                  {t.support.whatsappOrders}
                </h3>
                <p className="mt-1 font-mono-data text-sm font-semibold text-slate-800 dark:text-zinc-100">
                  {settings.whatsappDisplayNumber}
                </p>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-zinc-400">
                  Primary channel for order slips, verification, and top-up updates.
                </p>
              </div>

              <div className="gaming-card rounded-2xl p-4 sm:p-5">
                <Clock className="h-5 w-5 text-purple-600 dark:text-purple-400" aria-hidden="true" />
                <h3 className="mt-2.5 font-display text-base font-bold text-slate-900 dark:text-white">
                  {t.support.supportHours}
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-zinc-100">
                  {settings.supportHours}
                </p>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-zinc-400">
                  Messages sent overnight are processed first thing in the morning.
                </p>
              </div>

              <div className="gaming-card rounded-2xl p-4 sm:p-5">
                <Mail className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <h3 className="mt-2.5 font-display text-base font-bold text-slate-900 dark:text-white">
                  {t.support.emailSupport}
                </h3>
                <a
                  href={`mailto:${settings.supportEmail}`}
                  className="mt-1 block truncate text-sm font-semibold text-slate-800 underline-offset-4 hover:underline dark:text-zinc-100 dark:hover:text-[#ffd166]"
                >
                  {settings.supportEmail}
                </a>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-zinc-400">
                  Include your Order ID and Player UID for faster help.
                </p>
              </div>

              <div className="gaming-card rounded-2xl p-4 sm:p-5">
                <ShieldCheck className="h-5 w-5 text-amber-600 dark:text-[#f5b82e]" aria-hidden="true" />
                <h3 className="mt-2.5 font-display text-base font-bold text-slate-900 dark:text-white">
                  {t.support.storePolicies}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
                  Read our manual verification rules, privacy details, and refund terms.
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold text-purple-700 dark:text-purple-300">
                  <button
                    type="button"
                    onClick={() => onOpenLegal('instructions')}
                    className="underline-offset-4 hover:underline"
                  >
                    {t.support.instructions}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacy')}
                    className="underline-offset-4 hover:underline"
                  >
                    {t.support.privacy}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('terms')}
                    className="underline-offset-4 hover:underline"
                  >
                    {t.support.terms}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white pb-24 pt-9 dark:border-purple-500/20 dark:bg-[#06050a] md:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src={settings.logoPath}
              alt={`${settings.shortName} logo`}
              referrerPolicy="no-referrer"
              className="h-10 w-10 rounded-xl border border-[#f5b82e]/50 object-cover object-top"
            />
            <div>
              <p className="font-display text-base font-extrabold text-slate-900 dark:text-white">
                {settings.storeName}
              </p>
              <p className="text-xs text-slate-500 dark:text-zinc-400">{settings.tagline}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-semibold text-slate-600 dark:text-zinc-400">
            <button
              type="button"
              onClick={() => onOpenLegal('instructions')}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Order Instructions
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Terms &amp; Conditions
            </button>
            <PWAInstallButton
              language={language}
              variant="footer"
              onNotify={onNotify}
            />
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-6xl border-t border-slate-100 px-4 pt-4 text-xs text-slate-500 dark:border-white/[0.06] sm:flex sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {settings.storeName}. All rights reserved.
          </p>
          <p className="mt-1 sm:mt-0">
            Independent top-up service. Not affiliated with or endorsed by Garena Free Fire.
          </p>
        </div>
      </footer>
    </>
  );
}
