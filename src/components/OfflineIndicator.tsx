import { WifiOff } from 'lucide-react';
import type { Language } from '../i18n/translations';

interface OfflineIndicatorProps {
  isOnline: boolean;
  language: Language;
}

export function OfflineIndicator({ isOnline, language }: OfflineIndicatorProps) {
  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-1/2 top-16 z-50 flex max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-xl border border-amber-500/40 bg-slate-900/95 px-3.5 py-2 text-xs font-semibold text-amber-200 shadow-lg backdrop-blur-md dark:border-[#f5b82e]/40 dark:bg-[#1a1330]/95"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0 text-[#f5b82e]" aria-hidden="true" />
      <span className="truncate">
        {language === 'si'
          ? 'ඔබ Offline — Packages බැලිය හැක. WhatsApp Order සඳහා Internet අවශ්‍යයි.'
          : 'You are offline — browsing cached packages. Internet needed to verify UID or send orders.'}
      </span>
    </div>
  );
}
