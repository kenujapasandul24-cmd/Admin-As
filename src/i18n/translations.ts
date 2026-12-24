export type Language = 'en' | 'si';

export interface Translations {
  nav: {
    diamonds: string;
    categories: string;
    order: string;
    support: string;
    home: string;
    packages: string;
    buyNow: string;
    howToOrder: string;
    menu: string;
  };
  hero: {
    tagline: string;
    description: string;
    buyDiamonds: string;
    howToOrder: string;
    startingPrice: string;
    categoriesCount: string;
    noPassword: string;
    uidOnly: string;
    manualVerify: string;
    liveUidHint: string;
  };
  catalog: {
    kicker: string;
    title: string;
    searchPlaceholder: string;
    all: string;
    featured: string;
    editPrices: string;
    savePrices: string;
    reset: string;
    cancel: string;
    buyNow: string;
    selected: string;
    noResults: string;
    noResultsHint: string;
    showAll: string;
    packagesWord: string;
    packageWord: string;
    editHint: string;
    toggleStoreFields: string;
    hideStoreFields: string;
  };
  categories: {
    diamonds: { label: string; shortLabel: string; description: string };
    memberships: { label: string; shortLabel: string; description: string };
    'level-up': { label: string; shortLabel: string; description: string };
    likes: { label: string; shortLabel: string; description: string };
    evo: { label: string; shortLabel: string; description: string };
  };
  payment: {
    title: string;
    subtitle: string;
    bocHeading: string;
    accountNo: string;
    bank: string;
    branch: string;
    accountName: string;
    copyAccountNumber: string;
    ezCashHeading: string;
    copyNumber: string;
    copiedSuccess: string;
    flowTitle: string;
    flowSteps: string[];
    methodLabel: string;
  };
  order: {
    kicker: string;
    title: string;
    subtitle: string;
    selectedLabel: string;
    change: string;
    totalToPay: string;
    step1Uid: string;
    uidPlaceholder: string;
    verifyUid: string;
    verifying: string;
    verifiedBadge: string;
    verifiedConfirm: string;
    nickname: string;
    playerUid: string;
    region: string;
    level: string;
    apiDisabledTitle: string;
    apiDisabledDesc: string;
    step2Whatsapp: string;
    whatsappPlaceholder: string;
    step3Package: string;
    amountLkr: string;
    step4Slip: string;
    uploadTitle: string;
    uploadHint: string;
    replace: string;
    remove: string;
    readyToAttach: string;
    shareNoteSupported: string;
    shareNoteFallback: string;
    orderNow: string;
    openingShare: string;
    verifyRequiredHint: string;
    unconfiguredOrderHint: string;
  };
  howToOrder: {
    kicker: string;
    title: string;
    fullInstructions: string;
    importantTitle: string;
  };
  support: {
    kicker: string;
    title: string;
    description: string;
    chatWhatsapp: string;
    copyNumber: string;
    copied: string;
    whatsappOrders: string;
    supportHours: string;
    emailSupport: string;
    storePolicies: string;
    instructions: string;
    privacy: string;
    terms: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      diamonds: 'Diamonds',
      categories: 'Categories',
      order: 'Order',
      support: 'Support',
      home: 'Home',
      packages: 'Packages',
      buyNow: 'Buy Now',
      howToOrder: 'How to Order',
      menu: 'Menu',
    },
    hero: {
      tagline: 'YOUR TRUSTED FREE FIRE DIAMOND STORE',
      description:
        'Fast, trusted Free Fire top-ups for Diamonds, Membership Packages, Level Up Passes, Profile Likes, and EVO Access. Pay via Bank of Ceylon or Dialog eZ Cash, upload your receipt, and share your order straight to WhatsApp.',
      buyDiamonds: 'Buy Diamonds',
      howToOrder: 'How to Order',
      startingPrice: 'Starting price',
      categoriesCount: '5 categories',
      noPassword: 'No password',
      uidOnly: 'UID Only',
      manualVerify: 'Manual Verification',
      liveUidHint: 'Real Free Fire UID check ready when server key is connected',
    },
    catalog: {
      kicker: 'Game Catalog',
      title: 'Choose Your Package',
      searchPlaceholder: 'Search packages (e.g. 310, Weekly, VIP, Likes, EVO)…',
      all: 'All',
      featured: 'Featured Packages',
      editPrices: 'Edit Prices',
      savePrices: 'Save Prices',
      reset: 'Reset',
      cancel: 'Cancel',
      buyNow: 'BUY NOW',
      selected: 'Selected',
      noResults: 'No packages found',
      noResultsHint: 'Try searching for Diamonds, Weekly, VIP, Level Up, Likes, or EVO.',
      showAll: 'Show All Packages',
      packagesWord: 'packages',
      packageWord: 'package',
      editHint: 'Update any LKR price below and tap Save Prices. Changes save on this device.',
      toggleStoreFields: 'Edit WhatsApp contact number',
      hideStoreFields: 'Hide WhatsApp contact field',
    },
    categories: {
      diamonds: {
        label: 'Diamonds',
        shortLabel: 'Diamonds',
        description: 'Direct Free Fire UID diamond packs from 25 up to 5600 Diamonds.',
      },
      memberships: {
        label: 'Membership Packages',
        shortLabel: 'Memberships',
        description: 'Weekly, Monthly, VIP, and SVIP Free Fire membership packs.',
      },
      'level-up': {
        label: 'Level Up',
        shortLabel: 'Level Up',
        description: 'Milestone Level Up Pass packs for growing Free Fire accounts.',
      },
      likes: {
        label: 'Profile Likes',
        shortLabel: 'Likes',
        description: 'Boost your Free Fire profile likes safely using your Player UID.',
      },
      evo: {
        label: 'EVO Access',
        shortLabel: 'EVO Access',
        description: '3, 7, and 30 day EVO gun access packages.',
      },
    },
    payment: {
      title: 'AS ACCOUNT STORE - PAYMENT DETAILS',
      subtitle: 'Please use ONLY the details below for payments.',
      bocHeading: 'BOC BANK TRANSFER',
      accountNo: 'Account No',
      bank: 'Bank',
      branch: 'Branch',
      accountName: 'Account Name',
      copyAccountNumber: 'COPY ACCOUNT NUMBER',
      ezCashHeading: 'DIALOG EZ CASH',
      copyNumber: 'COPY NUMBER',
      copiedSuccess: 'COPIED SUCCESSFULLY',
      flowTitle: 'Customer Payment Flow',
      flowSteps: [
        'Select a package above.',
        'View payment details below.',
        'Make payment using BOC Bank Transfer or Dialog eZ Cash.',
        'Upload your payment receipt screenshot.',
        'Enter Free Fire UID and verify player name.',
        'Submit your order using WhatsApp sharing.',
      ],
      methodLabel: 'Payment Method Used',
    },
    order: {
      kicker: 'Order Checkout',
      title: 'Complete Your Order',
      subtitle:
        'Use the exact payment details below, upload your receipt, verify your Free Fire UID, and tap ORDER NOW to share on WhatsApp.',
      selectedLabel: 'Selected Package',
      change: 'Change',
      totalToPay: 'Total to pay',
      step1Uid: '1. Free Fire Player UID',
      uidPlaceholder: 'Enter numeric UID (e.g. 1234567890)',
      verifyUid: 'VERIFY UID',
      verifying: 'Verifying…',
      verifiedBadge: 'VERIFIED',
      verifiedConfirm: 'Live lookup confirmed',
      nickname: 'Nickname',
      playerUid: 'Player UID',
      region: 'Region',
      level: 'Level',
      apiDisabledTitle: 'Real UID verification is currently disabled',
      apiDisabledDesc:
        'Add FREEFIRE_API_KEY in your server environment to enable live Free Fire nickname lookup (free tier supports SG / Sri Lanka). No fake names are used.',
      step2Whatsapp: '2. Your WhatsApp Number',
      whatsappPlaceholder: 'e.g. 077 123 4567',
      step3Package: '3. Package',
      amountLkr: 'Amount (LKR)',
      step4Slip: '4. Upload Payment Receipt',
      uploadTitle: 'Tap to upload payment receipt image',
      uploadHint: 'JPG, PNG, or WebP · Max 10 MB',
      replace: 'Replace',
      remove: 'Remove',
      readyToAttach: 'Ready to attach',
      shareNoteSupported:
        'Tapping ORDER NOW opens your device share sheet with both the order message and payment receipt attached. Pick WhatsApp, select our store number, and tap Send.',
      shareNoteFallback:
        'Your browser cannot attach images directly. Tapping ORDER NOW prepares your Order ID, message, and manual slip-attachment steps for WhatsApp.',
      orderNow: 'ORDER NOW',
      openingShare: 'Opening Share Sheet…',
      verifyRequiredHint: 'Verify your Free Fire UID above to unlock ordering.',
      unconfiguredOrderHint:
        'Ordering requires live UID verification once FREEFIRE_API_KEY is configured.',
    },
    howToOrder: {
      kicker: 'Order Guide',
      title: 'How to Order',
      fullInstructions: 'Full Order Instructions',
      importantTitle: 'Important Before You Pay',
    },
    support: {
      kicker: 'Customer Support',
      title: 'Contact & Help',
      description:
        'Need help with payment details, UID verification, or checking an order you sent on WhatsApp? Reach our team during support hours.',
      chatWhatsapp: 'Chat on WhatsApp',
      copyNumber: 'Copy Number',
      copied: 'Copied',
      whatsappOrders: 'WhatsApp Orders',
      supportHours: 'Support Hours',
      emailSupport: 'Email Support',
      storePolicies: 'Store Policies',
      instructions: 'Instructions',
      privacy: 'Privacy',
      terms: 'Terms',
    },
  },
  si: {
    nav: {
      diamonds: 'ඩයමන්ඩ්ස්',
      categories: 'කාණ්ඩ',
      order: 'ඇණවුම',
      support: 'සහාය',
      home: 'මුල් පිටුව',
      packages: 'පැකේජ',
      buyNow: 'මිලදී ගන්න',
      howToOrder: 'ඇණවුම් කරන හැටි',
      menu: 'මෙනුව',
    },
    hero: {
      tagline: 'ඔබේ විශ්වාසනීය FREE FIRE ඩයමන්ඩ් වෙළඳසැල',
      description:
        'Diamonds, Membership Packages, Level Up Pass, Profile Likes සහ EVO Access පහසුවෙන් ලබාගන්න. Bank of Ceylon හෝ Dialog eZ Cash මගින් ගෙවා, රිසිට්පත upload කර WhatsApp හරහා ඇණවුම එවන්න.',
      buyDiamonds: 'ඩයමන්ඩ්ස් ගන්න',
      howToOrder: 'ඇණවුම් කරන හැටි',
      startingPrice: 'ආරම්භක මිල',
      categoriesCount: 'කාණ්ඩ 5ක්',
      noPassword: 'Password අවශ්‍ය නෑ',
      uidOnly: 'UID පමණයි',
      manualVerify: 'අතින් පරීක්ෂා කෙරේ',
      liveUidHint: 'Server API යතුර එක් කළ පසු සැබෑ Free Fire UID පරීක්ෂාව ක්‍රියාත්මක වේ',
    },
    catalog: {
      kicker: 'ක්‍රීඩා පැකේජ',
      title: 'ඔබේ පැකේජය තෝරන්න',
      searchPlaceholder: 'පැකේජ සොයන්න (උදා: 310, Weekly, VIP, Likes, EVO)…',
      all: 'සියල්ල',
      featured: 'විශේෂ පැකේජ',
      editPrices: 'මිල සංස්කරණය',
      savePrices: 'මිල සුරකින්න',
      reset: 'මුල් තත්වයට',
      cancel: 'අවලංගු කරන්න',
      buyNow: 'BUY NOW',
      selected: 'තෝරා ඇත',
      noResults: 'පැකේජ හමු නොවීය',
      noResultsHint: 'Diamonds, Weekly, VIP, Level Up, Likes හෝ EVO ලෙස සොයා බලන්න.',
      showAll: 'සියලුම පැකේජ පෙන්වන්න',
      packagesWord: 'පැකේජ',
      packageWord: 'පැකේජය',
      editHint: 'පහත LKR මිල වෙනස් කර "මිල සුරකින්න" ඔබන්න. මෙම උපාංගයේ සුරැකේ.',
      toggleStoreFields: 'WhatsApp අංකය සංස්කරණය',
      hideStoreFields: 'WhatsApp අංකය සඟවන්න',
    },
    categories: {
      diamonds: {
        label: 'Diamonds (ඩයමන්ඩ්ස්)',
        shortLabel: 'Diamonds',
        description: '25 සිට 5600 දක්වා Free Fire UID ඩයමන්ඩ් පැකේජ.',
      },
      memberships: {
        label: 'Membership Packages',
        shortLabel: 'Memberships',
        description: 'Weekly, Monthly, VIP සහ SVIP Free Fire සාමාජිකත්ව පැකේජ.',
      },
      'level-up': {
        label: 'Level Up',
        shortLabel: 'Level Up',
        description: 'ඔබේ Free Fire ගිණුම සඳහා Level Up Pass පැකේජ.',
      },
      likes: {
        label: 'Profile Likes',
        shortLabel: 'Likes',
        description: 'Player UID මගින් ආරක්ෂිතව ඔබේ profile likes වැඩි කරගන්න.',
      },
      evo: {
        label: 'EVO Access',
        shortLabel: 'EVO Access',
        description: 'දින 3, දින 7 සහ දින 30 EVO ගන් ප්‍රවේශ පැකේජ.',
      },
    },
    payment: {
      title: 'AS ACCOUNT STORE - PAYMENT DETAILS',
      subtitle: 'ගෙවීම් සඳහා පහත සඳහන් විස්තර පමණක් භාවිතා කරන්න.',
      bocHeading: 'BOC BANK TRANSFER',
      accountNo: 'Account No',
      bank: 'Bank',
      branch: 'Branch',
      accountName: 'Account Name',
      copyAccountNumber: 'COPY ACCOUNT NUMBER',
      ezCashHeading: 'DIALOG EZ CASH',
      copyNumber: 'COPY NUMBER',
      copiedSuccess: 'COPIED SUCCESSFULLY',
      flowTitle: 'ගෙවීම් පියවර',
      flowSteps: [
        'ඉහතින් පැකේජයක් තෝරන්න.',
        'පහත ගෙවීම් විස්තර පරීක්ෂා කරන්න.',
        'BOC Bank Transfer හෝ Dialog eZ Cash මගින් ගෙවීම සිදු කරන්න.',
        'ගෙවීම් රිසිට්පතේ (slip) ඡායාරූපය upload කරන්න.',
        'Free Fire UID ඇතුළත් කර නම පරීක්ෂා කරන්න.',
        'WhatsApp මගින් ඇණවුම යොමු කරන්න.',
      ],
      methodLabel: 'භාවිතා කළ ගෙවීම් ක්‍රමය',
    },
    order: {
      kicker: 'ඇණවුම් කිරීම',
      title: 'ඔබේ ඇණවුම සම්පූර්ණ කරන්න',
      subtitle:
        'පහත නිවැරදි ගෙවීම් විස්තර භාවිතා කර රිසිට්පත upload කරන්න, Free Fire UID තහවුරු කර ORDER NOW ඔබන්න.',
      selectedLabel: 'තෝරාගත් පැකේජය',
      change: 'වෙනස් කරන්න',
      totalToPay: 'ගෙවිය යුතු මුදල',
      step1Uid: '1. Free Fire Player UID',
      uidPlaceholder: 'අංක UID ඇතුළත් කරන්න (උදා: 1234567890)',
      verifyUid: 'VERIFY UID',
      verifying: 'පරීක්ෂා වේ…',
      verifiedBadge: 'VERIFIED',
      verifiedConfirm: 'සජීවී පරීක්ෂාව තහවුරු විය',
      nickname: 'නම (Nickname)',
      playerUid: 'Player UID',
      region: 'Region',
      level: 'Level',
      apiDisabledTitle: 'සැබෑ UID පරීක්ෂාව දැනට අක්‍රියයි',
      apiDisabledDesc:
        'සැබෑ Free Fire නම් ලබාගැනීමට server environment හි FREEFIRE_API_KEY එක් කරන්න (SG / Sri Lanka සඳහා free tier ඇත). ව්‍යාජ නම් භාවිතා නොකෙරේ.',
      step2Whatsapp: '2. ඔබේ WhatsApp අංකය',
      whatsappPlaceholder: 'උදා: 077 123 4567',
      step3Package: '3. පැකේජය',
      amountLkr: 'මුදල (LKR)',
      step4Slip: '4. ගෙවීම් රිසිට්පත Upload කරන්න',
      uploadTitle: 'රිසිට්පත් ඡායාරූපය තෝරන්න',
      uploadHint: 'JPG, PNG, හෝ WebP · උපරිම 10 MB',
      replace: 'වෙනස් කරන්න',
      remove: 'ඉවත් කරන්න',
      readyToAttach: 'ඇමිණීමට සූදානම්',
      shareNoteSupported:
        'ORDER NOW එබූ විට ඇණවුම් පණිවිඩය සහ රිසිට්පත සමඟ ඔබේ phone share sheet විවෘත වේ. WhatsApp තෝරා Send ඔබන්න.',
      shareNoteFallback:
        'ඔබේ browser එකෙන් ඡායාරූප සෘජුව share කළ නොහැක. ORDER NOW එබූ විට WhatsApp හරහා යැවීමට පියවර පෙන්වයි.',
      orderNow: 'ORDER NOW',
      openingShare: 'Share Sheet විවෘත වේ…',
      verifyRequiredHint: 'ඇණවුම් කිරීමට ඉහතින් Free Fire UID තහවුරු කරන්න.',
      unconfiguredOrderHint: 'FREEFIRE_API_KEY සැකසූ පසු UID පරීක්ෂාව සමඟ ඇණවුම් කළ හැක.',
    },
    howToOrder: {
      kicker: 'ඇණවුම් මාර්ගෝපදේශය',
      title: 'ඇණවුම් කරන්නේ කෙසේද',
      fullInstructions: 'සම්පූර්ණ උපදෙස්',
      importantTitle: 'ගෙවීමට පෙර වැදගත් කරුණු',
    },
    support: {
      kicker: 'පාරිභෝගික සහාය',
      title: 'සම්බන්ධ වන්න සහ සහාය',
      description:
        'ගෙවීම් විස්තර, UID පරීක්ෂාව හෝ WhatsApp හරහා යැවූ ඇණවුමක් ගැන සහාය අවශ්‍යද? අප හා සම්බන්ධ වන්න.',
      chatWhatsapp: 'WhatsApp හි කතා කරන්න',
      copyNumber: 'අංකය Copy කරන්න',
      copied: 'Copy විය',
      whatsappOrders: 'WhatsApp ඇණවුම්',
      supportHours: 'සහාය වේලාවන්',
      emailSupport: 'Email සහාය',
      storePolicies: 'වෙළඳසැල් නීති',
      instructions: 'උපදෙස්',
      privacy: 'පෞද්ගලිකත්වය',
      terms: 'කොන්දේසි',
    },
  },
};
