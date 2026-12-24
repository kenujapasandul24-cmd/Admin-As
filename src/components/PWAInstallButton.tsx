import { Download, MoreVertical, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { Language } from '../i18n/translations';

interface PWAInstallButtonProps {
  language: Language;
  variant?: 'header-mobile' | 'compact' | 'footer';
  onNotify?: (message: string) => void;
}

export function PWAInstallButton({
  language,
  variant = 'compact',
  onNotify,
}: PWAInstallButtonProps) {
  const { isStandalone, isIOS, canPrompt, promptInstall } = usePWAInstall();
  const [guideOpen, setGuideOpen] = useState(false);

  if (isStandalone) {
    return null;
  }

  const label = language === 'si' ? 'App එක Install' : 'Install App';

  async function handleClick() {
    if (canPrompt) {
      const outcome = await promptInstall();
      if (outcome === 'accepted') {
        onNotify?.(
          language === 'si'
            ? 'ADMIN AS App එක ඔබගේ දුරකථනයට install වෙමින් පවතී.'
            : 'Installing ADMIN AS Top Up Store...'
        );
      }
      return;
    }
    setGuideOpen(true);
  }

  const buttonClass =
    variant === 'header-mobile'
      ? 'mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-amber-400/50 bg-amber-50 px-3 text-sm font-bold text-amber-900 transition-colors hover:bg-amber-100 dark:border-[#f5b82e]/35 dark:bg-[#1f1630] dark:text-[#ffd166] dark:hover:bg-[#2a1d40]'
      : variant === 'footer'
        ? 'inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-amber-400/50 bg-amber-50 px-4 py-2 text-xs font-bold text-amber-900 transition-colors hover:bg-amber-100 dark:border-[#f5b82e]/40 dark:bg-[#19112b] dark:text-[#ffd166] dark:hover:bg-[#24183d]'
        : 'inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border border-amber-400/50 bg-amber-50 px-5 py-3 text-sm font-bold text-amber-900 transition-colors hover:bg-amber-100 dark:border-[#f5b82e]/35 dark:bg-[#1a1330]/90 dark:text-[#ffd166] dark:hover:bg-[#261a42] sm:w-auto';

  return (
    <>
      <button type="button" onClick={handleClick} className={buttonClass}>
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">{label}</span>
      </button>

      {guideOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/75 p-4 backdrop-blur-sm sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-app-title"
          onClick={() => setGuideOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-purple-500/30 bg-white p-5 shadow-2xl dark:bg-[#100b1e] sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/pwa-192x192.png"
                  alt="ADMIN AS App Icon"
                  className="h-11 w-11 rounded-xl border border-[#f5b82e]/50 object-cover"
                />
                <div>
                  <h3
                    id="install-app-title"
                    className="font-display text-base font-extrabold text-slate-900 dark:text-white"
                  >
                    {language === 'si' ? 'Android / Phone App එක ලෙස Install කරන්න' : 'Install as Mobile App'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400">
                    ADMIN AS Top Up Store
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label="Close install instructions"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-white/10 dark:text-zinc-400 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 dark:border-white/10 dark:bg-[#161028] dark:text-zinc-200">
                <p className="font-semibold text-slate-900 dark:text-white">
                  {language === 'si' ? 'iPhone / iPad (Safari):' : 'On iPhone / iPad (Safari):'}
                </p>
                <ol className="space-y-2.5 text-xs leading-relaxed sm:text-sm">
                  <li className="flex items-start gap-2.5">
                    <Share className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-[#f5b82e]" />
                    <span>
                      {language === 'si'
                        ? 'පහළ තියෙන Share බොත්තම ඔබන්න.'
                        : 'Tap the Share button at the bottom of Safari.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <PlusSquare className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-[#f5b82e]" />
                    <span>
                      {language === 'si'
                        ? '"Add to Home Screen" තෝරා Add ඔබන්න.'
                        : 'Scroll down, tap "Add to Home Screen", then tap Add.'}
                    </span>
                  </li>
                </ol>
              </div>
            ) : (
              <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 dark:border-white/10 dark:bg-[#161028] dark:text-zinc-200">
                <p className="font-semibold text-slate-900 dark:text-white">
                  {language === 'si' ? 'Android Chrome වලින්:' : 'On Android (Chrome):'}
                </p>
                <ol className="space-y-2.5 text-xs leading-relaxed sm:text-sm">
                  <li className="flex items-start gap-2.5">
                    <MoreVertical className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-[#f5b82e]" />
                    <span>
                      {language === 'si'
                        ? 'Chrome එකේ ඉහළ දකුණේ ඇති තිත් 3 (⋮) ඔබන්න.'
                        : 'Tap the three-dot menu (⋮) in the top right corner of Chrome.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-[#f5b82e]" />
                    <span>
                      {language === 'si'
                        ? '"Install app" හෝ "Add to Home screen" තෝරන්න.'
                        : 'Select "Install app" or "Add to Home screen" to install it like a real app.'}
                    </span>
                  </li>
                </ol>
                <p className="border-t border-slate-200 pt-2.5 text-[11px] leading-relaxed text-slate-500 dark:border-white/10 dark:text-zinc-400">
                  {language === 'si'
                    ? 'Tip: Direct .apk file එකක් ඕන නම්, මේ live link එක pwabuilder.com වෙත දාලා Android APK එක download කරගන්න.'
                    : 'Tip: To build a standalone .apk file for sharing, open this store URL in pwabuilder.com and package it for Android.'}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setGuideOpen(false)}
              className="gold-cta mt-4 flex min-h-[44px] w-full items-center justify-center rounded-xl text-sm font-extrabold"
            >
              {language === 'si' ? 'හරි, තේරුණා' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
