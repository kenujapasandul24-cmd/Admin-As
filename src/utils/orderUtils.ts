import type { DiamondPackage } from '../config/storeConfig';

export interface OrderFormValues {
  playerUid: string;
  customerNumber: string;
  packageId: string;
}

export interface OrderValidationErrors {
  playerUid?: string;
  customerNumber?: string;
  packageId?: string;
  slipFile?: string;
}

export interface VerifiedPlayer {
  uid: string;
  nickname: string;
  region: string | null;
  level: number | null;
  verifiedAt: string;
}

export interface FreeFireApiStatus {
  configured: boolean;
  provider: string;
  defaultRegion: string;
  supportedRegions: { code: string; label: string }[];
}

export interface PreparedOrder {
  orderId: string;
  playerUid: string;
  verifiedPlayer?: VerifiedPlayer | null;
  customerNumber: string;
  pkg: DiamondPackage;
  message: string;
  slipFile: File;
  slipPreviewUrl: string;
  createdAt: string;
}

export type ShareOutcome =
  | { status: 'shared_with_file' }
  | { status: 'cancelled' }
  | { status: 'unsupported'; reason: string }
  | { status: 'failed'; reason: string };

const MAX_SLIP_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];

export function formatLkr(amount: number): string {
  return new Intl.NumberFormat('en-LK', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function sanitizePhoneDigits(input: string): string {
  return input.replace(/\D/g, '');
}

export function generateOrderId(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(5);
    crypto.getRandomValues(bytes);
    for (let i = 0; i < bytes.length; i++) {
      suffix += alphabet[bytes[i] % alphabet.length];
    }
  } else {
    for (let i = 0; i < 5; i++) {
      suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
  }

  return `AS-${year}${month}${day}-${suffix}`;
}

export function buildWhatsAppOrderMessage(params: {
  orderId: string;
  playerUid: string;
  playerNickname?: string;
  playerRegion?: string | null;
  playerLevel?: number | null;
  categoryLabel?: string;
  packageLabel: string;
  priceLkr: number;
  customerNumber: string;
  paymentMethod?: string;
}): string {
  const formattedPrice = formatLkr(params.priceLkr);
  const lines = [
    'ADMIN AS TOP UP STORE',
    'NEW ORDER 💎',
    `Order ID: ${params.orderId}`,
    'Game: Free Fire',
    `Player UID: ${params.playerUid.trim()}`,
  ];

  if (params.playerNickname) {
    lines.push(`Player Name: ${params.playerNickname}`);
  }
  if (params.playerRegion) {
    lines.push(`Region: ${params.playerRegion}`);
  }
  if (typeof params.playerLevel === 'number') {
    lines.push(`Player Level: ${params.playerLevel}`);
  }
  if (params.categoryLabel) {
    lines.push(`Category: ${params.categoryLabel}`);
  }

  lines.push(
    `Package: ${params.packageLabel}`,
    `Price: LKR ${formattedPrice}`,
    `Customer Number: ${params.customerNumber.trim()}`,
    `Payment: ${params.paymentMethod || 'BOC Bank Transfer'}`,
    '',
    'Please verify my payment and process my order.'
  );

  return lines.join('\n');
}

const CLIENT_VERIFY_CACHE_TTL_MS = 5 * 60 * 1000;
const clientVerifyCache = new Map<string, { player: VerifiedPlayer; expiresAt: number }>();

export async function fetchFreeFireApiStatus(): Promise<FreeFireApiStatus> {
  const response = await fetch('/api/freefire/status', {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error('Could not check Free Fire verification service status.');
  }
  return (await response.json()) as FreeFireApiStatus;
}

export async function verifyFreeFireUid(
  uid: string,
  region: string
): Promise<
  | { ok: true; player: VerifiedPlayer; cached: boolean }
  | { ok: false; code: string; error: string }
> {
  const cleanUid = uid.trim();
  const cleanRegion = region.trim().toLowerCase();

  if (!/^\d{6,15}$/.test(cleanUid)) {
    return {
      ok: false,
      code: 'INVALID_UID',
      error: 'Enter a valid numeric Free Fire Player UID (6 to 15 digits).',
    };
  }

  const cacheKey = `${cleanRegion}:${cleanUid}`;
  const cached = clientVerifyCache.get(cacheKey);
  if (cached && Date.now() < cached.expiresAt) {
    return { ok: true, player: cached.player, cached: true };
  }

  try {
    const params = new URLSearchParams({ uid: cleanUid, region: cleanRegion });
    const response = await fetch(`/api/freefire/verify-uid?${params.toString()}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean;
      cached?: boolean;
      code?: string;
      error?: string;
      player?: VerifiedPlayer;
    } | null;

    if (!response.ok || !data?.success || !data.player?.nickname) {
      return {
        ok: false,
        code: data?.code ?? 'API_UNAVAILABLE',
        error:
          data?.error ??
          'Unable to verify this UID right now. Please check the UID and try again.',
      };
    }

    clientVerifyCache.set(cacheKey, {
      player: data.player,
      expiresAt: Date.now() + CLIENT_VERIFY_CACHE_TTL_MS,
    });

    return {
      ok: true,
      player: data.player,
      cached: Boolean(data.cached),
    };
  } catch {
    return {
      ok: false,
      code: 'API_UNAVAILABLE',
      error:
        'Could not reach the verification server. Check your internet connection and try again.',
    };
  }
}

export function buildWhatsAppChatUrl(businessNumber: string, message: string): string {
  const digits = sanitizePhoneDigits(businessNumber);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function validateSlipFile(file: File | null): string | null {
  if (!file) {
    return 'Please upload your bank transfer payment slip image.';
  }
  const type = (file.type || '').toLowerCase();
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  const hasAllowedType = ALLOWED_MIME_TYPES.includes(type);
  const hasAllowedExt = ['jpg', 'jpeg', 'png', 'webp'].includes(ext);

  if (!hasAllowedType && !hasAllowedExt) {
    return 'Only JPG, PNG, or WebP payment slip images are supported.';
  }
  if (file.size === 0) {
    return 'Selected image file appears empty. Please pick a valid slip image.';
  }
  if (file.size > MAX_SLIP_SIZE_BYTES) {
    return 'Payment slip image must be smaller than 10 MB.';
  }
  return null;
}

export function validateOrderForm(
  values: OrderFormValues,
  slipFile: File | null,
  selectedPackage: DiamondPackage | undefined
): OrderValidationErrors {
  const errors: OrderValidationErrors = {};

  const uidClean = values.playerUid.trim();
  if (!uidClean) {
    errors.playerUid = 'Enter your Free Fire Player UID.';
  } else if (!/^\d+$/.test(uidClean)) {
    errors.playerUid = 'Player UID must contain numbers only.';
  } else if (uidClean.length < 6 || uidClean.length > 15) {
    errors.playerUid = 'Player UID should be between 6 and 15 digits.';
  }

  const numberDigits = sanitizePhoneDigits(values.customerNumber);
  if (!values.customerNumber.trim()) {
    errors.customerNumber = 'Enter your WhatsApp number so we can contact you.';
  } else if (numberDigits.length < 9 || numberDigits.length > 15) {
    errors.customerNumber = 'Enter a valid WhatsApp number (9 to 15 digits).';
  }

  if (!selectedPackage || selectedPackage.priceLkr <= 0) {
    errors.packageId = 'Select a valid diamond package.';
  }

  const slipError = validateSlipFile(slipFile);
  if (slipError) {
    errors.slipFile = slipError;
  }

  return errors;
}

/**
 * Creates a clean File copy with an order-tagged filename and explicit MIME type
 * so Android Web Share targets (like WhatsApp) accept it reliably.
 */
export function buildShareableSlipFile(originalFile: File, orderId: string): File {
  const rawExt = originalFile.name.split('.').pop()?.toLowerCase();
  const mime =
    originalFile.type && originalFile.type.startsWith('image/')
      ? originalFile.type
      : rawExt === 'png'
        ? 'image/png'
        : rawExt === 'webp'
          ? 'image/webp'
          : 'image/jpeg';

  const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
  const fileName = `ADMIN-AS-Slip-${orderId}.${ext}`;

  try {
    return new File([originalFile], fileName, {
      type: mime,
      lastModified: Date.now(),
    });
  } catch {
    return originalFile;
  }
}

export function canShareFileNatively(sampleFile?: File): boolean {
  if (typeof navigator === 'undefined') return false;
  if (typeof navigator.share !== 'function') return false;
  if (typeof navigator.canShare !== 'function') return false;

  try {
    const testFile =
      sampleFile ?? new File([new Uint8Array([1])], 'slip.jpg', { type: 'image/jpeg' });
    return navigator.canShare({ files: [testFile] });
  } catch {
    return false;
  }
}

/**
 * Invokes the native Android/mobile Web Share sheet with both the payment slip
 * file attachment and the formatted WhatsApp order message in a single share action.
 * Must be invoked directly inside a user gesture handler.
 */
export async function shareOrderWithReceipt(
  slipFile: File,
  message: string
): Promise<ShareOutcome> {
  if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
    return {
      status: 'unsupported',
      reason: 'Your browser does not support native file sharing.',
    };
  }

  if (typeof navigator.canShare !== 'function') {
    return {
      status: 'unsupported',
      reason: 'Your browser cannot attach payment slip images to the share sheet.',
    };
  }

  const canAttachWithText = (() => {
    try {
      return navigator.canShare({ files: [slipFile], text: message });
    } catch {
      return false;
    }
  })();

  const canAttachFileOnly = (() => {
    try {
      return navigator.canShare({ files: [slipFile] });
    } catch {
      return false;
    }
  })();

  if (!canAttachWithText && !canAttachFileOnly) {
    return {
      status: 'unsupported',
      reason:
        'This device or browser does not support sharing image attachments directly to WhatsApp.',
    };
  }

  try {
    await navigator.share({
      files: [slipFile],
      text: message,
    });
    return { status: 'shared_with_file' };
  } catch (err) {
    const error = err as { name?: string; message?: string };
    if (error?.name === 'AbortError') {
      return { status: 'cancelled' };
    }
    return {
      status: 'failed',
      reason:
        error?.message ||
        'Could not open the share sheet with the payment slip. Use the manual fallback below.',
    };
  }
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
