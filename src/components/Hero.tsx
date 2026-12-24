import { ArrowDown, ShieldCheck, Smartphone, UserCheck } from 'lucide-react';
import { useState } from 'react';
import type { StoreSettings } from '../config/storeConfig';
import type { Language, Translations } from '../i18n/translations';
import { ProductVisual } from './ProductVisual';
import { PWAInstallButton } from './PWAInstallButton';

interface HeroProps {
  settings: StoreSettings;
  t: Translations;
  language: Language;
  lowestPriceLkr: number;
  totalProductCount: number;
  onBuyClick: () => void;
  onNotify?: (message: string) => void;
}

export function Hero({
  settings,
  t,
  language,
  lowestPriceLkr,
  totalProductCount,
  onBuyClick,
  onNotify,
}: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden pb-7 pt-4 sm:pb-10 sm:pt-7 lg:pb-12 lg:pt-9">
      <div className="gaming-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-purple-200 bg-gradient-to-br from-white via-purple-50/70 to-amber-50/60 shadow-xl shadow-slate-200/70 dark:border-purple-500/25 dark:from-[#191130] dark:via-[#0e0a1b] dark:to-[#08060f] dark:shadow-purple-950/40">
          <div
            className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-purple-400/20 blur-3xl dark:bg-purple-600/25"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-amber-300/20 blur-3xl dark:bg-[#f5b82e]/15"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 items-center gap-6 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <p className="font-display text-xs font-bold tracking-[0.12em] text-amber-700 uppercase dark:text-[#f5b82e] sm:text-sm">
                {t.hero.tagline}
              </p>

              <h1 className="mt-2 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[3.2rem]">
                {settings.storeName}
              </h1>

              <p className="mt-3.5 max-w-[54ch] text-sm leading-relaxed text-slate-600 dark:text-zinc-300 sm:text-base">
                {t.hero.description}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={onBuyClick}
                  className="gold-cta inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl px-7 py-3 text-base font-extrabold sm:w-auto"
                >
                  {t.hero.buyDiamonds}
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#how-to-order"
                  className="inline-flex min-h-[50px] w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-purple-400/35 dark:bg-purple-950/40 dark:text-zinc-100 dark:hover:bg-purple-900/45 sm:w-auto"
                >
                  {t.hero.howToOrder}
                </a>

                <PWAInstallButton
                  language={language}
                  variant="compact"
                  onNotify={onNotify}
                />
              </div>

              <div className="mt-7 grid grid-cols-3 gap-3 border-t border-slate-200 pt-5 dark:border-white/[0.08] sm:gap-6">
                <div>
                  <p className="font-mono-data text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                    LKR {lowestPriceLkr}+
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-zinc-400 sm:text-xs">
                    {t.hero.startingPrice}
                  </p>
                </div>
                <div>
                  <p className="font-mono-data text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                    {totalProductCount}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-zinc-400 sm:text-xs">
                    {t.hero.categoriesCount}
                  </p>
                </div>
                <div>
                  <p className="font-mono-data text-base font-bold text-amber-700 dark:text-[#ffd166] sm:text-lg">
                    {t.hero.uidOnly}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-zinc-400 sm:text-xs">
                    {t.hero.noPassword}
                  </p>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="relative mx-auto max-w-[300px] sm:max-w-[340px] lg:max-w-none">
                <div className="relative overflow-hidden rounded-2xl border border-amber-400/50 bg-[#0d0919] shadow-xl shadow-slate-900/20 dark:border-[#f5b82e]/30 dark:shadow-black/70">
                  {!imageError ? (
                    <img
                      src={settings.logoPath}
                      alt="ADMIN AS Top Up Store official banner"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="aspect-[4/3] w-full object-cover object-top lg:aspect-square"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-purple-950/70 via-[#0e0a1b] to-[#1e1508] p-6 lg:aspect-square">
                      <ProductVisual
                        category="diamonds"
                        tier="crown"
                        className="h-28 w-36 animate-diamond-float"
                      />
                    </div>
                  )}

                  <div className="relative -mt-16 bg-gradient-to-t from-[#06050a] via-[#06050a]/80 to-transparent px-4 pb-3 pt-10">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-zinc-200 sm:text-xs">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#f5b82e] shrink-0" />
                        {settings.regionLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-zinc-300">
                        <Smartphone className="h-3.5 w-3.5 text-purple-300 shrink-0" />
                        {t.hero.manualVerify}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-3 hidden items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400 lg:flex">
                  <UserCheck className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400 shrink-0" />
                  {t.hero.liveUidHint}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
