import { Gem, Headphones, Home, ShoppingBag } from 'lucide-react';
import type { Translations } from '../i18n/translations';

export type NavSectionId = 'top' | 'packages' | 'order' | 'contact';

interface MobileBottomNavProps {
  activeSection: NavSectionId;
  t: Translations;
  onNavigate: (section: NavSectionId) => void;
}

export function MobileBottomNav({ activeSection, t, onNavigate }: MobileBottomNavProps) {
  const items: { id: NavSectionId; label: string; icon: typeof Home }[] = [
    { id: 'top', label: t.nav.home, icon: Home },
    { id: 'packages', label: t.nav.packages, icon: Gem },
    { id: 'order', label: t.nav.order, icon: ShoppingBag },
    { id: 'contact', label: t.nav.support, icon: Headphones },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-lg pb-safe dark:border-purple-500/25 dark:bg-[#090612]/95 md:hidden"
    >
      <div className="mx-auto grid h-[58px] max-w-lg grid-cols-4 items-center px-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 transition-colors ${
                isActive
                  ? 'text-amber-600 dark:text-[#f5b82e]'
                  : 'text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-1 h-0.5 w-6 rounded-full bg-amber-600 dark:bg-[#f5b82e]"
                />
              )}
              <Icon
                className={`h-5 w-5 transition-transform duration-150 ${
                  isActive ? 'scale-105' : ''
                }`}
                aria-hidden="true"
              />
              <span className="truncate max-w-full text-[10px] font-bold tracking-tight leading-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
