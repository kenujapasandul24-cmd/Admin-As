import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import type { StoreSettings } from '../config/storeConfig';
import type { Language, Translations } from '../i18n/translations';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  settings: StoreSettings;
  t: Translations;
  theme: 'dark' | 'light';
  language: Language;
  onToggleTheme: () => void;
  onToggleLanguage: () => void;
  onBuyClick: () => void;
  onNotify?: (message: string) => void;
}

export function Header({
  settings,
  t,
  theme,
  language,
  onToggleTheme,
  onToggleLanguage,
  onBuyClick,
  onNotify,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.nav.diamonds, href: '#category-diamonds' },
    { label: t.nav.categories, href: '#packages' },
    { label: t.nav.order, href: '#order' },
    { label: t.nav.support, href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-lg transition-colors dark:border-purple-500/20 dark:bg-[#07050c]/90">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-3.5 sm:px-6 md:h-16 md:gap-6 lg:px-8">
        {/* Brand logo & single-line wordmark */}
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2 whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
        >
          <img
            src={settings.logoPath}
            alt={`${settings.shortName} logo`}
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded-lg border border-[#f5b82e]/50 object-cover object-top sm:h-9 sm:w-9"
          />
          <span className="font-display text-sm font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-lg">
            {settings.shortName} <span className="text-amber-600 dark:text-[#f5b82e]">Top Up</span>
          </span>
        </a>

        {/* Desktop navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600 dark:text-zinc-300"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-purple-700 dark:hover:text-[#ffd166]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions: Language, Dark/Light toggle, Buy Now, Mobile menu */}
        <div className="flex items-center gap-1.5 shrink-0 sm:gap-2">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label="Switch language between English and Sinhala"
            className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 px-2.5 text-xs font-bold text-slate-800 whitespace-nowrap transition-colors hover:bg-slate-200 dark:border-purple-500/25 dark:bg-[#140e24] dark:text-zinc-100 dark:hover:bg-purple-900/40"
          >
            {language === 'en' ? 'සිංහල' : 'EN'}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200 dark:border-purple-500/25 dark:bg-[#140e24] dark:text-[#f5b82e] dark:hover:bg-purple-900/40"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onBuyClick}
            className="gold-cta hidden sm:inline-flex h-9 items-center justify-center rounded-lg px-4 text-xs font-extrabold whitespace-nowrap shrink-0 md:h-10 md:text-sm"
          >
            {t.nav.buyNow}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200 dark:border-purple-500/25 dark:bg-[#140e24] dark:text-zinc-200 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 pt-3 dark:border-purple-500/20 dark:bg-[#0b0816] md:hidden">
          <nav aria-label="Mobile menu" className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-800 dark:border-white/[0.08] dark:bg-[#140e24] dark:text-zinc-100"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#how-to-order"
            onClick={() => setMobileOpen(false)}
            className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-xl border border-purple-200 bg-purple-50 px-3 text-sm font-semibold text-purple-800 dark:border-purple-400/25 dark:bg-purple-950/30 dark:text-purple-200"
          >
            {t.nav.howToOrder}
          </a>
          <PWAInstallButton
            language={language}
            variant="header-mobile"
            onNotify={onNotify}
          />
        </div>
      )}
    </header>
  );
}
