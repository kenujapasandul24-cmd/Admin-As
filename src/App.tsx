import { useCallback, useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowToOrder } from './components/HowToOrder';
import { LegalModal, type LegalTab } from './components/LegalModal';
import { MobileBottomNav, type NavSectionId } from './components/MobileBottomNav';
import { OfflineIndicator } from './components/OfflineIndicator';
import { OrderHandoffModal } from './components/OrderHandoffModal';
import { OrderSection } from './components/OrderSection';
import { PackagesSection } from './components/PackagesSection';
import { SupportAndFooter } from './components/SupportAndFooter';
import { usePWAInstall } from './hooks/usePWAInstall';
import {
  clearStoredPackages,
  clearStoredSettings,
  DEFAULT_PACKAGES,
  DEFAULT_STORE_SETTINGS,
  type DiamondPackage,
  loadStoredPackages,
  loadStoredSettings,
  saveStoredPackages,
  saveStoredSettings,
  type StoreSettings,
} from './config/storeConfig';
import { TRANSLATIONS, type Language } from './i18n/translations';
import type { PreparedOrder, ShareOutcome } from './utils/orderUtils';

const THEME_STORAGE_KEY = 'admin_as_theme_v1';
const LANG_STORAGE_KEY = 'admin_as_lang_v1';

export default function App() {
  const [packages, setPackages] = useState<DiamondPackage[]>(() => loadStoredPackages());
  const [settings, setSettings] = useState<StoreSettings>(() => loadStoredSettings());
  const [selectedPackageId, setSelectedPackageId] = useState<string>('ff-310');
  const [activeNavSection, setActiveNavSection] = useState<NavSectionId>('top');
  const [handoffState, setHandoffState] = useState<{
    order: PreparedOrder;
    outcome: ShareOutcome;
  } | null>(null);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  });

  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'si' ? 'si' : 'en';
  });

  const { isOnline } = usePWAInstall();
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem(LANG_STORAGE_KEY, language);
  }, [language]);

  const lowestPriceLkr = useMemo(
    () => Math.min(...packages.map((p) => p.priceLkr)),
    [packages]
  );

  useEffect(() => {
    const ids: NavSectionId[] = ['top', 'packages', 'order', 'contact'];
    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      let current: NavSectionId = 'top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveNavSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const notify = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const scrollToSection = useCallback((id: NavSectionId) => {
    setActiveNavSection(id);
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectPackage = useCallback(
    (pkgId: string, scrollToOrder = false) => {
      setSelectedPackageId(pkgId);
      if (scrollToOrder) {
        scrollToSection('order');
      }
    },
    [scrollToSection]
  );

  const handleSavePrices = useCallback((updatedPrices: Record<string, number>) => {
    setPackages((prev) => {
      const next = prev.map((pkg) =>
        updatedPrices[pkg.id] ? { ...pkg, priceLkr: updatedPrices[pkg.id] } : pkg
      );
      saveStoredPackages(next);
      return next;
    });
  }, []);

  const handleResetPrices = useCallback(() => {
    clearStoredPackages();
    setPackages(DEFAULT_PACKAGES);
  }, []);

  const handleSaveSettings = useCallback((updated: StoreSettings) => {
    saveStoredSettings(updated);
    setSettings(updated);
  }, []);

  const handleResetSettings = useCallback(() => {
    clearStoredSettings();
    setSettings(DEFAULT_STORE_SETTINGS);
  }, []);

  const handleOrderReady = useCallback((order: PreparedOrder, outcome: ShareOutcome) => {
    setHandoffState({ order, outcome });
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#06050a] dark:text-[#f6f4fa]">
      <Header
        settings={settings}
        t={t}
        theme={theme}
        language={language}
        onToggleTheme={() => setTheme((curr) => (curr === 'dark' ? 'light' : 'dark'))}
        onToggleLanguage={() => setLanguage((curr) => (curr === 'en' ? 'si' : 'en'))}
        onBuyClick={() => scrollToSection('packages')}
        onNotify={notify}
      />

      <OfflineIndicator isOnline={isOnline} language={language} />

      <main>
        <Hero
          settings={settings}
          t={t}
          language={language}
          lowestPriceLkr={lowestPriceLkr}
          totalProductCount={packages.length}
          onBuyClick={() => scrollToSection('packages')}
          onNotify={notify}
        />

        <PackagesSection
          packages={packages}
          settings={settings}
          t={t}
          selectedPackageId={selectedPackageId}
          onSelectPackage={handleSelectPackage}
          onSavePrices={handleSavePrices}
          onResetPrices={handleResetPrices}
          onSaveSettings={handleSaveSettings}
          onResetSettings={handleResetSettings}
          onNotify={notify}
        />

        <OrderSection
          packages={packages}
          settings={settings}
          t={t}
          selectedPackageId={selectedPackageId}
          onSelectPackage={(pkgId) => handleSelectPackage(pkgId, false)}
          onOrderReady={handleOrderReady}
          onNotify={notify}
        />

        <HowToOrder t={t} onOpenInstructions={() => setLegalTab('instructions')} />

        <SupportAndFooter
          settings={settings}
          t={t}
          language={language}
          onOpenLegal={(tab) => setLegalTab(tab)}
          onNotify={notify}
        />
      </main>

      <MobileBottomNav
        activeSection={activeNavSection}
        t={t}
        onNavigate={scrollToSection}
      />

      {handoffState && (
        <OrderHandoffModal
          order={handoffState.order}
          outcome={handoffState.outcome}
          settings={settings}
          onOutcomeChange={(outcome) =>
            setHandoffState((prev) => (prev ? { ...prev, outcome } : null))
          }
          onClose={() => setHandoffState(null)}
          onNotify={notify}
        />
      )}

      {legalTab && (
        <LegalModal
          activeTab={legalTab}
          settings={settings}
          onTabChange={setLegalTab}
          onClose={() => setLegalTab(null)}
        />
      )}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-[60] max-w-[90vw] -translate-x-1/2 truncate rounded-xl border border-emerald-500/40 bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-xl shadow-black/50 dark:border-[#f5b82e]/50 dark:bg-[#1a1330] sm:bottom-6 sm:text-sm"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
