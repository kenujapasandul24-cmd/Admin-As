export type DiamondTier =
  | 'single'
  | 'twin'
  | 'trio'
  | 'pouch'
  | 'stack'
  | 'vault'
  | 'hoard'
  | 'crown';

export type ProductCategory =
  | 'diamonds'
  | 'memberships'
  | 'level-up'
  | 'likes'
  | 'evo';

export interface ProductCategoryMeta {
  id: ProductCategory;
  label: string;
  shortLabel: string;
  description: string;
  accentColor: string;
}

export interface DiamondPackage {
  id: string;
  category: ProductCategory;
  diamonds: number;
  label: string;
  priceLkr: number;
  tier: DiamondTier;
  imagePath?: string;
  tag?: string;
  featured?: boolean;
  subtitle: string;
}

export interface BocBankDetails {
  accountNumber: string;
  bankName: string;
  branch: string;
  accountName: string;
}

export interface EzCashNumber {
  id: string;
  number: string;
}

export interface StoreSettings {
  storeName: string;
  shortName: string;
  tagline: string;
  regionLabel: string;
  logoPath: string;
  whatsappBusinessNumber: string; // Digits with country code for wa.me links
  whatsappDisplayNumber: string; // Formatted display string
  supportEmail: string;
  supportHours: string;
  bocBank: BocBankDetails;
  ezCashNumbers: EzCashNumber[];
}

// Generated product artwork paths matching uploaded reference screenshots (no prices in images)
export const PRODUCT_IMAGES = {
  diamondsChest: '/src/assets/images/ff_diamonds_chest_1798105728123.jpg',
  membershipWeeklyLite: '/src/assets/images/ff_membership_weekly_lite_1798105729049.jpg',
  membershipWeekly: '/src/assets/images/ff_membership_weekly_1798105725332.jpg',
  membershipMonthly: '/src/assets/images/ff_membership_monthly_1798105727272.jpg',
  levelUpPass: '/src/assets/images/ff_level_up_pass_1798105727365.jpg',
  evoAccess: '/src/assets/images/ff_evo_access_badge_1798105728753.jpg',
} as const;

export const PRODUCT_CATEGORIES: ProductCategoryMeta[] = [
  {
    id: 'diamonds',
    label: 'Diamonds',
    shortLabel: 'Diamonds',
    description: 'Direct Free Fire UID diamond packs from 25 up to 5600 Diamonds.',
    accentColor: 'text-sky-500 dark:text-sky-400',
  },
  {
    id: 'memberships',
    label: 'Membership Packages',
    shortLabel: 'Memberships',
    description: 'Weekly, Monthly, VIP, and SVIP Free Fire membership packs.',
    accentColor: 'text-amber-600 dark:text-[#f5b82e]',
  },
  {
    id: 'level-up',
    label: 'Level Up',
    shortLabel: 'Level Up',
    description: 'Milestone Level Up Pass packs for growing Free Fire accounts.',
    accentColor: 'text-purple-600 dark:text-purple-400',
  },
  {
    id: 'likes',
    label: 'Profile Likes',
    shortLabel: 'Likes',
    description: 'Boost your Free Fire profile likes safely using your Player UID.',
    accentColor: 'text-rose-500 dark:text-rose-400',
  },
  {
    id: 'evo',
    label: 'EVO Access',
    shortLabel: 'EVO Access',
    description: '3, 7, and 30 day EVO gun access packages.',
    accentColor: 'text-orange-500 dark:text-amber-400',
  },
];

/**
 * Exact payment details as provided by AS ACCOUNT STORE.
 * Do not modify account numbers or invent extra payment methods.
 */
export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  storeName: 'ADMIN AS TOP UP STORE',
  shortName: 'ADMIN AS',
  tagline: 'YOUR TRUSTED FREE FIRE DIAMOND STORE',
  regionLabel: 'SG Region · Sri Lanka',
  logoPath: '/assets/aistudio/IMG-20261224-WA0038_34f14af1.jpg',
  whatsappBusinessNumber: '94776497460',
  whatsappDisplayNumber: '0776497460',
  supportEmail: 'support@adminastopup.lk',
  supportHours: 'Daily · 8:00 AM – 11:30 PM (IST)',
  bocBank: {
    accountNumber: '0094520017',
    bankName: 'Bank of Ceylon',
    branch: 'Kurunegala Branch (9)',
    accountName: 'MR J HAKILESHAN',
  },
  ezCashNumbers: [
    { id: 'ez-1', number: '0776497460' },
    { id: 'ez-2', number: '0760961792' },
  ],
};

export const DEFAULT_PACKAGES: DiamondPackage[] = [
  // Existing 8 Diamonds packages — completely preserved
  {
    id: 'ff-25',
    category: 'diamonds',
    diamonds: 25,
    label: '25 Diamonds',
    priceLkr: 95,
    tier: 'single',
    imagePath: PRODUCT_IMAGES.diamondsChest,
    subtitle: 'Quick top-up starter',
  },
  {
    id: 'ff-50',
    category: 'diamonds',
    diamonds: 50,
    label: '50 Diamonds',
    priceLkr: 185,
    tier: 'twin',
    imagePath: PRODUCT_IMAGES.diamondsChest,
    subtitle: 'Small event spins',
  },
  {
    id: 'ff-100',
    category: 'diamonds',
    diamonds: 100,
    label: '100 Diamonds',
    priceLkr: 350,
    tier: 'trio',
    imagePath: PRODUCT_IMAGES.diamondsChest,
    tag: 'Starter Pick',
    subtitle: 'Daily deals & crates',
  },
  {
    id: 'ff-310',
    category: 'diamonds',
    diamonds: 310,
    label: '310 Diamonds',
    priceLkr: 1050,
    tier: 'pouch',
    imagePath: PRODUCT_IMAGES.diamondsChest,
    tag: 'Popular',
    featured: true,
    subtitle: 'Booyah Pass ready',
  },
  {
    id: 'ff-520',
    category: 'diamonds',
    diamonds: 520,
    label: '520 Diamonds',
    priceLkr: 1750,
    tier: 'stack',
    imagePath: PRODUCT_IMAGES.diamondsChest,
    tag: 'Best Value',
    featured: true,
    subtitle: 'Bundles & gun skins',
  },
  {
    id: 'ff-1060',
    category: 'diamonds',
    diamonds: 1060,
    label: '1060 Diamonds',
    priceLkr: 3450,
    tier: 'vault',
    imagePath: PRODUCT_IMAGES.diamondsChest,
    subtitle: 'Evo upgrades & spins',
  },
  {
    id: 'ff-2180',
    category: 'diamonds',
    diamonds: 2180,
    label: '2180 Diamonds',
    priceLkr: 6950,
    tier: 'hoard',
    imagePath: PRODUCT_IMAGES.diamondsChest,
    subtitle: 'Heavy event push',
  },
  {
    id: 'ff-5600',
    category: 'diamonds',
    diamonds: 5600,
    label: '5600 Diamonds',
    priceLkr: 17400,
    tier: 'crown',
    imagePath: PRODUCT_IMAGES.diamondsChest,
    tag: 'Max Pack',
    subtitle: 'Full collection vault',
  },

  // 1. MEMBERSHIP PACKAGES (7 exact requested products)
  {
    id: 'membership-weekly-lite',
    category: 'memberships',
    diamonds: 0,
    label: 'Weekly Lite Membership',
    priceLkr: 120,
    tier: 'single',
    imagePath: PRODUCT_IMAGES.membershipWeeklyLite,
    subtitle: '7-day lite diamond pass',
  },
  {
    id: 'membership-weekly',
    category: 'memberships',
    diamonds: 0,
    label: 'Weekly Membership',
    priceLkr: 535,
    tier: 'stack',
    imagePath: PRODUCT_IMAGES.membershipWeekly,
    tag: 'Popular',
    featured: true,
    subtitle: 'Weekly diamond rewards',
  },
  {
    id: 'membership-monthly',
    category: 'memberships',
    diamonds: 0,
    label: 'Monthly Membership',
    priceLkr: 2670,
    tier: 'vault',
    imagePath: PRODUCT_IMAGES.membershipMonthly,
    tag: 'Best Value',
    subtitle: '30-day diamond rewards',
  },
  {
    id: 'membership-vip',
    category: 'memberships',
    diamonds: 0,
    label: 'VIP Membership',
    priceLkr: 3205,
    tier: 'vault',
    imagePath: PRODUCT_IMAGES.membershipMonthly,
    subtitle: 'VIP membership bundle',
  },
  {
    id: 'membership-vip-plus',
    category: 'memberships',
    diamonds: 0,
    label: 'VIP Plus Membership',
    priceLkr: 3325,
    tier: 'hoard',
    imagePath: PRODUCT_IMAGES.membershipMonthly,
    subtitle: 'Enhanced VIP bundle',
  },
  {
    id: 'membership-svip',
    category: 'memberships',
    diamonds: 0,
    label: 'SVIP Membership',
    priceLkr: 4470,
    tier: 'hoard',
    imagePath: PRODUCT_IMAGES.membershipMonthly,
    tag: 'SVIP',
    subtitle: 'Super VIP membership pack',
  },
  {
    id: 'membership-svip-plus',
    category: 'memberships',
    diamonds: 0,
    label: 'SVIP Plus Membership',
    priceLkr: 9615,
    tier: 'crown',
    imagePath: PRODUCT_IMAGES.membershipMonthly,
    tag: 'Max VIP',
    subtitle: 'Top-tier SVIP Plus pack',
  },

  // Existing Level Up products — completely preserved
  {
    id: 'lvl-pass-starter',
    category: 'level-up',
    diamonds: 0,
    label: 'Level Up Pass (Full)',
    priceLkr: 560,
    tier: 'pouch',
    imagePath: PRODUCT_IMAGES.levelUpPass,
    tag: 'High Return',
    subtitle: 'Claim diamonds Lv. 6 to 30',
  },
  {
    id: 'lvl-pass-pro',
    category: 'level-up',
    diamonds: 0,
    label: 'Level Up Bundle',
    priceLkr: 1450,
    tier: 'vault',
    imagePath: PRODUCT_IMAGES.levelUpPass,
    subtitle: 'Level Up Pass + 310 Diamonds',
  },

  // 2. PROFILE LIKES (4 exact requested products)
  {
    id: 'profile-likes-500',
    category: 'likes',
    diamonds: 0,
    label: '500 Likes',
    priceLkr: 150,
    tier: 'twin',
    subtitle: 'Safe UID profile likes boost',
  },
  {
    id: 'profile-likes-1000',
    category: 'likes',
    diamonds: 0,
    label: '1,000 Likes',
    priceLkr: 250,
    tier: 'trio',
    tag: 'Popular',
    subtitle: 'Fast UID profile likes boost',
  },
  {
    id: 'profile-likes-5000',
    category: 'likes',
    diamonds: 0,
    label: '5,000 Likes',
    priceLkr: 900,
    tier: 'vault',
    subtitle: 'High-volume likes package',
  },
  {
    id: 'profile-likes-10000',
    category: 'likes',
    diamonds: 0,
    label: '10,000 Likes',
    priceLkr: 1800,
    tier: 'crown',
    tag: 'Max Boost',
    subtitle: 'Ultimate profile likes pack',
  },

  // 3. EVO ACCESS (3 exact requested products)
  {
    id: 'evo-access-3d',
    category: 'evo',
    diamonds: 0,
    label: '3 Days',
    priceLkr: 185,
    tier: 'trio',
    imagePath: PRODUCT_IMAGES.evoAccess,
    subtitle: '3-day EVO access pass',
  },
  {
    id: 'evo-access-7d',
    category: 'evo',
    diamonds: 0,
    label: '7 Days',
    priceLkr: 300,
    tier: 'vault',
    imagePath: PRODUCT_IMAGES.evoAccess,
    tag: 'Popular',
    subtitle: '7-day EVO access pass',
  },
  {
    id: 'evo-access-30d',
    category: 'evo',
    diamonds: 0,
    label: '30 Days',
    priceLkr: 800,
    tier: 'crown',
    imagePath: PRODUCT_IMAGES.evoAccess,
    tag: 'Best Value',
    subtitle: '30-day EVO access pass',
  },
];

// Preserve exact existing key for Diamonds & Level Up local price overrides
const PACKAGES_STORAGE_KEY = 'admin_as_packages_v1';
const SETTINGS_STORAGE_KEY = 'admin_as_store_settings_v2';

export function loadStoredPackages(): DiamondPackage[] {
  if (typeof window === 'undefined') return DEFAULT_PACKAGES;
  try {
    const raw = window.localStorage.getItem(PACKAGES_STORAGE_KEY);
    if (!raw) return DEFAULT_PACKAGES;
    const parsed = JSON.parse(raw) as Record<string, number>;
    return DEFAULT_PACKAGES.map((pkg) => {
      const savedPrice = parsed[pkg.id];
      if (typeof savedPrice === 'number' && Number.isFinite(savedPrice) && savedPrice > 0) {
        return { ...pkg, priceLkr: Math.round(savedPrice) };
      }
      return pkg;
    });
  } catch {
    return DEFAULT_PACKAGES;
  }
}

export function saveStoredPackages(packages: DiamondPackage[]): void {
  if (typeof window === 'undefined') return;
  const priceMap: Record<string, number> = {};
  packages.forEach((pkg) => {
    priceMap[pkg.id] = Math.round(pkg.priceLkr);
  });
  window.localStorage.setItem(PACKAGES_STORAGE_KEY, JSON.stringify(priceMap));
}

export function clearStoredPackages(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(PACKAGES_STORAGE_KEY);
}

export function loadStoredSettings(): StoreSettings {
  if (typeof window === 'undefined') return DEFAULT_STORE_SETTINGS;
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_STORE_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<StoreSettings>;
    return {
      ...DEFAULT_STORE_SETTINGS,
      ...parsed,
      // Always keep exact verified payment details intact
      bocBank: DEFAULT_STORE_SETTINGS.bocBank,
      ezCashNumbers: DEFAULT_STORE_SETTINGS.ezCashNumbers,
    };
  } catch {
    return DEFAULT_STORE_SETTINGS;
  }
}

export function saveStoredSettings(settings: StoreSettings): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(
    SETTINGS_STORAGE_KEY,
    JSON.stringify({
      whatsappBusinessNumber: settings.whatsappBusinessNumber,
      whatsappDisplayNumber: settings.whatsappDisplayNumber,
    })
  );
}

export function clearStoredSettings(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(SETTINGS_STORAGE_KEY);
}
