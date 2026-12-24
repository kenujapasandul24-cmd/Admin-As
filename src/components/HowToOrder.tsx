import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface HowToOrderProps {
  t: Translations;
  onOpenInstructions: () => void;
}

const STEPS = [
  {
    number: '01',
    title: 'Choose Package',
    description:
      'Search or browse Diamonds, Membership Packages, Level Up, Profile Likes, or EVO Access and tap BUY NOW.',
  },
  {
    number: '02',
    title: 'Pay via BOC or eZ Cash',
    description:
      'Use only the exact Bank of Ceylon (0094520017) or Dialog eZ Cash numbers displayed on checkout and save your slip.',
  },
  {
    number: '03',
    title: 'Verify UID & Upload Slip',
    description:
      'Verify your Free Fire Player UID nickname, enter your WhatsApp number, and upload your clear payment receipt.',
  },
  {
    number: '04',
    title: 'Share & Press Send',
    description:
      'Tap ORDER NOW to open your share sheet with the Order ID, category, package, price, and receipt attached, then tap Send in WhatsApp.',
  },
];

const QUICK_NOTES = [
  'Only your numeric Free Fire Player UID is required — never share passwords or OTP codes.',
  'Orders are NOT automatically approved or delivered by the website. We verify your payment manually on WhatsApp.',
  'Keep your bank transfer or eZ Cash reference number until the order is completed.',
  'Double-check your verified Player UID and nickname before paying — delivered top-ups cannot be reversed.',
];

export function HowToOrder({ t, onOpenInstructions }: HowToOrderProps) {
  return (
    <section
      id="how-to-order"
      className="scroll-mt-16 border-t border-slate-200 py-12 dark:border-purple-500/15 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-amber-700 uppercase dark:text-[#f5b82e]">
              {t.howToOrder.kicker}
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {t.howToOrder.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenInstructions}
            className="inline-flex min-h-[42px] items-center gap-1.5 self-start rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-purple-500/25 dark:bg-[#120d22] dark:text-zinc-200 sm:self-auto sm:text-sm whitespace-nowrap"
          >
            {t.howToOrder.fullInstructions}
            <ArrowUpRight className="h-4 w-4 text-amber-600 dark:text-[#f5b82e]" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
          {STEPS.map((step) => (
            <div key={step.number} className="gaming-card flex flex-col rounded-2xl p-4 sm:p-5">
              <span className="font-mono-data text-2xl font-extrabold text-amber-600 dark:text-[#f5b82e]">
                {step.number}
              </span>
              <h3 className="mt-2.5 font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                {step.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-purple-500/20 dark:bg-[#120d22] sm:p-6">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            {t.howToOrder.importantTitle}
          </h3>
          <ul className="mt-3.5 grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {QUICK_NOTES.map((note) => (
              <li
                key={note}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-zinc-300 sm:text-sm"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-[#f5b82e]"
                  aria-hidden="true"
                />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
