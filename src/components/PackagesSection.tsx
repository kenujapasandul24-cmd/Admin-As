import {
  Check,
  Crown,
  Flame,
  Gem,
  Heart,
  LayoutGrid,
  Pencil,
  Rocket,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  PRODUCT_CATEGORIES,
  type DiamondPackage,
  type ProductCategory,
  type StoreSettings,
} from '../config/storeConfig';
import type { Translations } from '../i18n/translations';
import { formatLkr, sanitizePhoneDigits } from '../utils/orderUtils';
import { ProductVisual } from './ProductVisual';

interface PackagesSectionProps {
  packages: DiamondPackage[];
  settings: StoreSettings;
  t: Translations;
  selectedPackageId: string;
  onSelectPackage: (pkgId: string, scrollToOrder?: boolean) => void;
  onSavePrices: (updatedPrices: Record<string, number>) => void;
  onResetPrices: () => void;
  onSaveSettings: (updated: StoreSettings) => void;
  onResetSettings: () => void;
  onNotify: (message: string) => void;
}

const CATEGORY_ICONS: Record<ProductCategory, typeof Gem> = {
  diamonds: Gem,
  memberships: Crown,
  'level-up': Rocket,
  likes: Heart,
  evo: Flame,
};

type CategoryFilter = 'all' | ProductCategory;

export function PackagesSection({
  packages,
  settings,
  t,
  selectedPackageId,
  onSelectPackage,
  onSavePrices,
  onResetPrices,
  onSaveSettings,
  onResetSettings,
  onNotify,
}: PackagesSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');

  const [isEditing, setIsEditing] = useState(false);
  const [draftPrices, setDraftPrices] = useState<Record<string, string>>({});
  const [showStoreFields, setShowStoreFields] = useState(false);
  const [draftWhatsapp, setDraftWhatsapp] = useState(settings.whatsappDisplayNumber);
  const [draftError, setDraftError] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPackages = useMemo(() => {
    return packages.filter((pkg) => {
      if (activeCategory !== 'all' && pkg.category !== activeCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        pkg.label.toLowerCase().includes(normalizedQuery) ||
        pkg.subtitle.toLowerCase().includes(normalizedQuery) ||
        pkg.category.toLowerCase().includes(normalizedQuery) ||
        (pkg.tag?.toLowerCase().includes(normalizedQuery) ?? false) ||
        String(pkg.priceLkr).includes(normalizedQuery)
      );
    });
  }, [packages, activeCategory, normalizedQuery]);

  const featuredPackages = useMemo(
    () => packages.filter((pkg) => pkg.featured),
    [packages]
  );

  const visibleCategories = useMemo(() => {
    const list =
      activeCategory === 'all'
        ? PRODUCT_CATEGORIES
        : PRODUCT_CATEGORIES.filter((c) => c.id === activeCategory);
    return list
      .map((meta) => ({
        meta,
        items: filteredPackages.filter((pkg) => pkg.category === meta.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, filteredPackages]);

  function enterEditMode() {
    const map: Record<string, string> = {};
    packages.forEach((pkg) => {
      map[pkg.id] = String(pkg.priceLkr);
    });
    setDraftPrices(map);
    setDraftWhatsapp(settings.whatsappDisplayNumber);
    setDraftError(null);
    setIsEditing(true);
  }

  function handleSave() {
    const nextPrices: Record<string, number> = {};
    for (const pkg of packages) {
      const val = Number(draftPrices[pkg.id]);
      if (!Number.isFinite(val) || val <= 0) {
        setDraftError(`Enter a valid LKR price greater than 0 for ${pkg.label}.`);
        return;
      }
      nextPrices[pkg.id] = Math.round(val);
    }

    if (showStoreFields) {
      const digits = sanitizePhoneDigits(draftWhatsapp);
      if (digits.length < 9 || digits.length > 15) {
        setDraftError('Enter a valid WhatsApp business number.');
        return;
      }
      onSaveSettings({
        ...settings,
        whatsappBusinessNumber: digits,
        whatsappDisplayNumber: draftWhatsapp.trim(),
      });
    }

    onSavePrices(nextPrices);
    setDraftError(null);
    setIsEditing(false);
    setShowStoreFields(false);
    onNotify('Package prices updated.');
  }

  function handleReset() {
    onResetPrices();
    onResetSettings();
    setIsEditing(false);
    setShowStoreFields(false);
    setDraftError(null);
    onNotify('Default prices restored.');
  }

  function renderProductCard(pkg: DiamondPackage, highlightFeatured = false) {
    const isSelected = pkg.id === selectedPackageId;
    const isImageCard = Boolean(pkg.imagePath);

    return (
      <article
        key={`${highlightFeatured ? 'feat-' : ''}${pkg.id}`}
        className={`group relative flex flex-col rounded-2xl p-3 sm:p-4 ${
          isSelected && !isEditing
            ? 'gaming-card-selected'
            : 'gaming-card hover:-translate-y-0.5'
        }`}
      >
        {/* Top quiet kicker */}
        <div className="flex min-h-[18px] items-center justify-between gap-2">
          <span
            className={`truncate text-[11px] font-bold ${
              pkg.tag
                ? 'text-amber-700 dark:text-[#f5b82e]'
                : 'text-slate-500 dark:text-zinc-400'
            }`}
          >
            {pkg.tag ?? t.categories[pkg.category].shortLabel}
          </span>
          {isSelected && !isEditing && (
            <span className="inline-flex shrink-0 items-center gap-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              {t.catalog.selected}
            </span>
          )}
        </div>

        {/* Clean product artwork stage matching uploaded screenshot style */}
        <div
          className={`my-2.5 overflow-hidden rounded-xl border border-slate-200/80 dark:border-white/10 ${
            isImageCard
              ? 'aspect-[4/3] bg-[#f4f5f9]'
              : 'flex aspect-[4/3] items-center justify-center bg-gradient-to-b from-rose-50 via-white to-purple-50 dark:from-purple-950/50 dark:via-[#110c21] dark:to-[#080610]'
          }`}
        >
          <ProductVisual
            category={pkg.category}
            tier={pkg.tier}
            imagePath={pkg.imagePath}
            alt={pkg.label}
            className={
              isImageCard
                ? 'h-full w-full transition-transform duration-200 group-hover:scale-105'
                : 'h-[78%] w-[78%] transition-transform duration-200 group-hover:scale-105'
            }
          />
        </div>

        {/* Title & subtitle */}
        <h4 className="font-display text-sm font-extrabold leading-snug text-slate-900 dark:text-white sm:text-base">
          {pkg.label}
        </h4>
        <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-500 dark:text-zinc-400 sm:text-xs">
          {pkg.subtitle}
        </p>

        {/* Price + working BUY NOW button */}
        <div className="mt-auto pt-3">
          {!isEditing ? (
            <div className="space-y-2.5 border-t border-slate-100 pt-2.5 dark:border-white/[0.08]">
              <p className="font-mono-data text-base font-extrabold text-sky-700 dark:text-[#ffd166] sm:text-lg">
                LKR {formatLkr(pkg.priceLkr)}
              </p>
              <button
                type="button"
                onClick={() => onSelectPackage(pkg.id, true)}
                className={`flex min-h-[40px] w-full items-center justify-center rounded-xl px-3 text-xs font-extrabold tracking-wide transition-all ${
                  isSelected
                    ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                    : 'gold-cta'
                }`}
              >
                {isSelected ? `${t.catalog.selected} · ${t.catalog.buyNow}` : t.catalog.buyNow}
              </button>
            </div>
          ) : (
            <div className="border-t border-slate-200 pt-2.5 dark:border-white/[0.08]">
              <label className="block">
                <span className="mb-1 block text-[11px] text-slate-500 dark:text-zinc-400">
                  Price (LKR)
                </span>
                <input
                  type="number"
                  min={1}
                  step={1}
                  inputMode="numeric"
                  value={draftPrices[pkg.id] ?? String(pkg.priceLkr)}
                  onChange={(e) => {
                    setDraftPrices((prev) => ({ ...prev, [pkg.id]: e.target.value }));
                    if (draftError) setDraftError(null);
                  }}
                  className="h-10 w-full rounded-lg border border-purple-400/50 bg-slate-50 px-3 font-mono-data text-sm font-semibold text-slate-900 outline-none focus:border-amber-500 dark:bg-[#07050d] dark:text-white"
                />
              </label>
            </div>
          )}
        </div>
      </article>
    );
  }

  return (
    <section id="packages" className="scroll-mt-16 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-amber-700 uppercase dark:text-[#f5b82e]">
              {t.catalog.kicker}
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {t.catalog.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isEditing ? (
              <button
                type="button"
                onClick={enterEditMode}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 dark:border-purple-500/25 dark:bg-[#120d22] dark:text-zinc-200 dark:hover:border-[#f5b82e]/50 dark:hover:text-white sm:text-sm"
              >
                <Pencil className="h-3.5 w-3.5 text-amber-600 dark:text-[#f5b82e]" aria-hidden="true" />
                {t.catalog.editPrices}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-white/15 dark:text-zinc-300 sm:text-sm"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {t.catalog.reset}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setShowStoreFields(false);
                    setDraftError(null);
                  }}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-white/15 dark:text-zinc-300 sm:text-sm"
                >
                  <X className="h-3.5 w-3.5" />
                  {t.catalog.cancel}
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="gold-cta inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold sm:text-sm"
                >
                  <Check className="h-4 w-4" />
                  {t.catalog.savePrices}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Search bar */}
        <div className="mt-5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-zinc-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.catalog.searchPlaceholder}
              aria-label={t.catalog.searchPlaceholder}
              className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-11 pr-11 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-colors focus:border-amber-500 dark:border-purple-500/25 dark:bg-[#0f0b1d] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-[#f5b82e]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-zinc-400 dark:hover:bg-white/5"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Product categories"
          className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pb-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl border px-4 text-xs font-bold whitespace-nowrap transition-all sm:text-sm ${
              activeCategory === 'all'
                ? 'border-[#f5b82e] bg-[#f5b82e] text-[#09070e]'
                : 'border-slate-200 bg-white text-slate-700 hover:border-purple-300 dark:border-purple-500/20 dark:bg-[#120d22] dark:text-zinc-200 dark:hover:border-purple-400/50'
            }`}
          >
            <LayoutGrid className="h-4 w-4 shrink-0" aria-hidden="true" />
            {t.catalog.all}
          </button>

          {PRODUCT_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl border px-4 text-xs font-bold whitespace-nowrap transition-all sm:text-sm ${
                  isActive
                    ? 'border-[#f5b82e] bg-[#f5b82e] text-[#09070e]'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-purple-300 dark:border-purple-500/20 dark:bg-[#120d22] dark:text-zinc-200 dark:hover:border-purple-400/50'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#09070e]' : cat.accentColor}`}
                  aria-hidden="true"
                />
                {t.categories[cat.id].shortLabel}
              </button>
            );
          })}
        </div>

        {/* Inline Edit Prices Notice */}
        {isEditing && (
          <div className="mt-5 rounded-2xl border border-purple-300 bg-purple-50 p-4 dark:border-purple-500/35 dark:bg-[#140e26] sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-slate-700 dark:text-zinc-200 sm:text-sm">
                {t.catalog.editHint}
              </p>
              <button
                type="button"
                onClick={() => setShowStoreFields((prev) => !prev)}
                className="self-start text-xs font-bold text-amber-700 underline-offset-4 hover:underline dark:text-[#f5b82e] sm:self-auto whitespace-nowrap"
              >
                {showStoreFields ? t.catalog.hideStoreFields : t.catalog.toggleStoreFields}
              </button>
            </div>

            {showStoreFields && (
              <div className="mt-4 border-t border-purple-200 pt-4 dark:border-white/10">
                <label className="block max-w-sm">
                  <span className="mb-1 block text-xs font-medium text-slate-700 dark:text-zinc-300">
                    Business WhatsApp Number
                  </span>
                  <input
                    type="tel"
                    value={draftWhatsapp}
                    onChange={(e) => setDraftWhatsapp(e.target.value)}
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono-data text-sm text-slate-900 outline-none focus:border-amber-500 dark:border-white/15 dark:bg-[#08060f] dark:text-white"
                  />
                </label>
              </div>
            )}

            {draftError && (
              <p role="alert" className="mt-3 text-xs font-semibold text-rose-600 dark:text-rose-400">
                {draftError}
              </p>
            )}
          </div>
        )}

        {/* Featured Packages spotlight */}
        {activeCategory === 'all' && !normalizedQuery && !isEditing && (
          <div className="mt-8">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-600 dark:text-[#f5b82e]" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                {t.catalog.featured}
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
              {featuredPackages.map((pkg) => renderProductCard(pkg, true))}
            </div>
          </div>
        )}

        {/* Category Sections */}
        {visibleCategories.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center dark:border-white/10 dark:bg-[#110c20]">
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {t.catalog.noResults}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
              {t.catalog.noResultsHint}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 inline-flex min-h-[42px] items-center justify-center rounded-xl border border-purple-300 bg-purple-50 px-5 text-sm font-semibold text-purple-800 dark:border-purple-400/35 dark:bg-purple-950/40 dark:text-white"
            >
              {t.catalog.showAll}
            </button>
          </div>
        ) : (
          <div className="mt-9 space-y-10 sm:space-y-12">
            {visibleCategories.map(({ meta, items }) => {
              const Icon = CATEGORY_ICONS[meta.id];
              const catCopy = t.categories[meta.id];
              return (
                <div key={meta.id} id={`category-${meta.id}`} className="scroll-mt-20">
                  <div className="mb-4 flex flex-col gap-1 border-b border-slate-200 pb-3 dark:border-white/[0.08] sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#161028]">
                        <Icon className={`h-5 w-5 ${meta.accentColor}`} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                          {catCopy.label}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-zinc-400">
                          {catCopy.description}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400">
                      {items.length}{' '}
                      {items.length === 1 ? t.catalog.packageWord : t.catalog.packagesWord}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
                    {items.map((pkg) => renderProductCard(pkg))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
