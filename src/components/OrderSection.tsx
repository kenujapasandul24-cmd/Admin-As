import {
  AlertCircle,
  ImagePlus,
  Share2,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  PRODUCT_CATEGORIES,
  type DiamondPackage,
  type StoreSettings,
} from '../config/storeConfig';
import type { Translations } from '../i18n/translations';
import {
  buildShareableSlipFile,
  buildWhatsAppOrderMessage,
  canShareFileNatively,
  formatFileSize,
  formatLkr,
  generateOrderId,
  type OrderValidationErrors,
  type PreparedOrder,
  shareOrderWithReceipt,
  type ShareOutcome,
  validateOrderForm,
  validateSlipFile,
} from '../utils/orderUtils';
import { PaymentDetailsSection } from './PaymentDetailsSection';
import { ProductVisual } from './ProductVisual';

interface OrderSectionProps {
  packages: DiamondPackage[];
  settings: StoreSettings;
  t: Translations;
  selectedPackageId: string;
  onSelectPackage: (pkgId: string) => void;
  onOrderReady: (order: PreparedOrder, outcome: ShareOutcome) => void;
  onNotify: (message: string) => void;
}

type PaymentMethodChoice = 'BOC Bank Transfer' | 'Dialog eZ Cash';

export function OrderSection({
  packages,
  settings,
  t,
  selectedPackageId,
  onSelectPackage,
  onOrderReady,
  onNotify,
}: OrderSectionProps) {
  const [playerUid, setPlayerUid] = useState('');
  const [customerNumber, setCustomerNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodChoice>('BOC Bank Transfer');
  const [slipFile, setSlipFile] = useState<File | null>(null);
  const [slipPreviewUrl, setSlipPreviewUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<OrderValidationErrors>({});
  const [isDragging, setIsDragging] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const uidInputRef = useRef<HTMLInputElement>(null);
  const numberInputRef = useRef<HTMLInputElement>(null);
  const uploadContainerRef = useRef<HTMLDivElement>(null);

  const selectedPackage = packages.find((p) => p.id === selectedPackageId) ?? packages[0];
  const selectedCategoryMeta = PRODUCT_CATEGORIES.find(
    (c) => c.id === selectedPackage.category
  );
  const fileShareSupported = canShareFileNatively();

  const groupedPackages = useMemo(
    () =>
      PRODUCT_CATEGORIES.map((meta) => ({
        meta,
        items: packages.filter((p) => p.category === meta.id),
      })).filter((g) => g.items.length > 0),
    [packages]
  );

  function applySlipFile(file: File | null) {
    if (!file) return;
    const errorMsg = validateSlipFile(file);
    if (errorMsg) {
      setErrors((prev) => ({ ...prev, slipFile: errorMsg }));
      return;
    }

    if (slipPreviewUrl) {
      URL.revokeObjectURL(slipPreviewUrl);
    }

    const preview = URL.createObjectURL(file);
    setSlipFile(file);
    setSlipPreviewUrl(preview);
    setErrors((prev) => ({ ...prev, slipFile: undefined }));
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    applySlipFile(file);
    e.target.value = '';
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0] ?? null;
    applySlipFile(file);
  }

  function handleRemoveSlip() {
    if (slipPreviewUrl) {
      URL.revokeObjectURL(slipPreviewUrl);
    }
    setSlipFile(null);
    setSlipPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const validationErrors = validateOrderForm(
      { playerUid, customerNumber, packageId: selectedPackage?.id ?? '' },
      slipFile,
      selectedPackage
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.playerUid) {
        uidInputRef.current?.focus();
      } else if (validationErrors.customerNumber) {
        numberInputRef.current?.focus();
      } else if (validationErrors.slipFile) {
        uploadContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    if (!slipFile || !selectedPackage || !slipPreviewUrl) return;

    const cleanUid = playerUid.trim();
    const orderId = generateOrderId();
    const message = buildWhatsAppOrderMessage({
      orderId,
      playerUid: cleanUid,
      categoryLabel: selectedCategoryMeta?.label ?? selectedPackage.category,
      packageLabel: selectedPackage.label,
      priceLkr: selectedPackage.priceLkr,
      customerNumber,
      paymentMethod,
    });
    const shareableFile = buildShareableSlipFile(slipFile, orderId);

    const preparedOrder: PreparedOrder = {
      orderId,
      playerUid: cleanUid,
      customerNumber: customerNumber.trim(),
      pkg: selectedPackage,
      message,
      slipFile: shareableFile,
      slipPreviewUrl,
      createdAt: new Date().toLocaleString('en-LK', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    setIsSharing(true);
    try {
      const outcome = await shareOrderWithReceipt(shareableFile, message);
      onOrderReady(preparedOrder, outcome);
    } finally {
      setIsSharing(false);
    }
  }

  return (
    <section
      id="order"
      className="scroll-mt-16 border-t border-slate-200 bg-slate-100/75 py-12 dark:border-purple-500/15 dark:bg-[#090712] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-amber-700 uppercase dark:text-[#f5b82e]">
            {t.order.kicker}
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {t.order.title}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
            {t.order.subtitle}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left column: Selected summary + Exact BOC & eZ Cash Payment Details */}
          <div className="space-y-5 lg:col-span-5">
            {/* Selected package summary */}
            <div className="rounded-2xl border border-amber-400/60 bg-gradient-to-br from-amber-50 via-white to-purple-50 p-4 shadow-sm dark:border-[#f5b82e]/35 dark:from-[#1d1433] dark:via-[#130e24] dark:to-[#0c0817] sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-slate-600 dark:text-zinc-400">
                  {t.order.selectedLabel} · {selectedCategoryMeta?.label}
                </p>
                <a
                  href="#packages"
                  className="text-xs font-bold text-amber-700 underline-offset-4 hover:underline dark:text-[#f5b82e]"
                >
                  {t.order.change}
                </a>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-[#f4f5f9] dark:border-white/10">
                    <ProductVisual
                      category={selectedPackage.category}
                      tier={selectedPackage.tier}
                      imagePath={selectedPackage.imagePath}
                      alt={selectedPackage.label}
                      className={
                        selectedPackage.imagePath ? 'h-full w-full' : 'h-14 w-[72px]'
                      }
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-base font-extrabold text-slate-900 dark:text-white sm:text-lg">
                      {selectedPackage.label}
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-zinc-400">
                      {selectedPackage.subtitle}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-mono-data text-lg font-extrabold text-sky-700 dark:text-[#ffd166] sm:text-xl">
                    LKR {formatLkr(selectedPackage.priceLkr)}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400">
                    {t.order.totalToPay}
                  </p>
                </div>
              </div>
            </div>

            {/* Exact BOC Bank & Dialog eZ Cash payment details + payment flow */}
            <PaymentDetailsSection settings={settings} t={t} onNotify={onNotify} />
          </div>

          {/* Right column: Order Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-purple-500/20 dark:bg-[#120d22] sm:p-6 lg:col-span-7"
          >
            <div className="space-y-5">
              {/* Step 1: Free Fire Player UID */}
              <div>
                <label
                  htmlFor="player-uid"
                  className="mb-1.5 block text-sm font-bold text-slate-900 dark:text-white"
                >
                  {t.order.step1Uid} <span className="text-amber-600 dark:text-[#f5b82e]">*</span>
                </label>

                <input
                  ref={uidInputRef}
                  id="player-uid"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder={t.order.uidPlaceholder}
                  value={playerUid}
                  onChange={(e) => {
                    const digitsOnly = e.target.value.replace(/\D/g, '');
                    setPlayerUid(digitsOnly);
                    if (errors.playerUid) {
                      setErrors((prev) => ({ ...prev, playerUid: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.playerUid)}
                  className={`h-12 w-full rounded-xl border bg-slate-50 px-4 font-mono-data text-base text-slate-900 placeholder:text-slate-400 outline-none transition-colors dark:bg-[#08060f] dark:text-white dark:placeholder:text-zinc-500 ${
                    errors.playerUid
                      ? 'border-rose-500 focus:border-rose-400'
                      : 'border-slate-300 focus:border-amber-500 dark:border-white/14 dark:focus:border-[#f5b82e]'
                  }`}
                />

                {errors.playerUid && (
                  <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.playerUid}</span>
                  </p>
                )}
              </div>

              {/* Step 2: Customer WhatsApp Number */}
              <div>
                <label
                  htmlFor="customer-whatsapp"
                  className="mb-1.5 block text-sm font-bold text-slate-900 dark:text-white"
                >
                  {t.order.step2Whatsapp}{' '}
                  <span className="text-amber-600 dark:text-[#f5b82e]">*</span>
                </label>
                <input
                  ref={numberInputRef}
                  id="customer-whatsapp"
                  type="tel"
                  inputMode="tel"
                  placeholder={t.order.whatsappPlaceholder}
                  value={customerNumber}
                  onChange={(e) => {
                    setCustomerNumber(e.target.value);
                    if (errors.customerNumber) {
                      setErrors((prev) => ({ ...prev, customerNumber: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.customerNumber)}
                  className={`h-12 w-full rounded-xl border bg-slate-50 px-4 font-mono-data text-base text-slate-900 placeholder:text-slate-400 outline-none transition-colors dark:bg-[#08060f] dark:text-white dark:placeholder:text-zinc-500 ${
                    errors.customerNumber
                      ? 'border-rose-500 focus:border-rose-400'
                      : 'border-slate-300 focus:border-amber-500 dark:border-white/14 dark:focus:border-[#f5b82e]'
                  }`}
                />
                {errors.customerNumber && (
                  <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.customerNumber}
                  </p>
                )}
              </div>

              {/* Step 3: Package dropdown & read-only amount */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="diamond-package"
                    className="mb-1.5 block text-sm font-bold text-slate-900 dark:text-white"
                  >
                    {t.order.step3Package}{' '}
                    <span className="text-amber-600 dark:text-[#f5b82e]">*</span>
                  </label>
                  <select
                    id="diamond-package"
                    value={selectedPackage.id}
                    onChange={(e) => {
                      onSelectPackage(e.target.value);
                      if (errors.packageId) setErrors((prev) => ({ ...prev, packageId: undefined }));
                    }}
                    className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm font-semibold text-slate-900 outline-none transition-colors focus:border-amber-500 dark:border-white/14 dark:bg-[#08060f] dark:text-white dark:focus:border-[#f5b82e]"
                  >
                    {groupedPackages.map(({ meta, items }) => (
                      <optgroup
                        key={meta.id}
                        label={meta.label}
                        className="bg-white text-slate-900 dark:bg-[#0e0b1a] dark:text-zinc-300"
                      >
                        {items.map((pkg) => (
                          <option
                            key={pkg.id}
                            value={pkg.id}
                            className="bg-white text-slate-900 dark:bg-[#0f0c1b] dark:text-white"
                          >
                            {pkg.label} — LKR {formatLkr(pkg.priceLkr)}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="package-price"
                    className="mb-1.5 block text-sm font-bold text-slate-900 dark:text-white"
                  >
                    {t.order.amountLkr}
                  </label>
                  <input
                    id="package-price"
                    type="text"
                    readOnly
                    value={`LKR ${formatLkr(selectedPackage.priceLkr)}`}
                    className="h-12 w-full cursor-default rounded-xl border border-slate-200 bg-slate-100 px-4 font-mono-data text-base font-extrabold text-sky-700 outline-none dark:border-white/10 dark:bg-[#0b0816] dark:text-[#ffd166]"
                  />
                </div>
              </div>

              {/* Payment method used selector */}
              <div>
                <span className="mb-2 block text-sm font-bold text-slate-900 dark:text-white">
                  {t.payment.methodLabel}
                </span>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {(['BOC Bank Transfer', 'Dialog eZ Cash'] as PaymentMethodChoice[]).map(
                    (method) => {
                      const active = paymentMethod === method;
                      return (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={`min-h-[44px] rounded-xl border px-4 text-sm font-bold transition-all ${
                            active
                              ? 'border-[#f5b82e] bg-[#f5b82e]/15 text-amber-800 dark:bg-[#f5b82e]/20 dark:text-[#ffd166]'
                              : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-white/10 dark:bg-[#08060f] dark:text-zinc-300'
                          }`}
                        >
                          {method}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Step 4: Payment Receipt Upload */}
              <div ref={uploadContainerRef}>
                <span className="mb-1.5 block text-sm font-bold text-slate-900 dark:text-white">
                  {t.order.step4Slip}{' '}
                  <span className="text-amber-600 dark:text-[#f5b82e]">*</span>
                </span>

                <input
                  ref={fileInputRef}
                  id="payment-slip-input"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="sr-only"
                />

                {!slipFile || !slipPreviewUrl ? (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`flex min-h-[144px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-6 text-center transition-colors ${
                      errors.slipFile
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/15'
                        : isDragging
                          ? 'border-amber-500 bg-amber-50 dark:bg-[#f5b82e]/10'
                          : 'border-slate-300 bg-slate-50 hover:border-purple-400 dark:border-purple-400/35 dark:bg-[#08060f] dark:hover:border-purple-400/70'
                    }`}
                  >
                    <div className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-[#f5b82e]">
                      <ImagePlus className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {t.order.uploadTitle}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
                      {t.order.uploadHint}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-purple-300 bg-slate-50 p-3.5 dark:border-purple-400/35 dark:bg-[#08060f]">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <img
                        src={slipPreviewUrl}
                        alt="Uploaded payment slip preview"
                        className="h-24 w-full rounded-xl border border-slate-200 object-cover dark:border-white/10 sm:h-20 sm:w-20 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                          {slipFile.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                          {formatFileSize(slipFile.size)} · {t.order.readyToAttach}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 dark:border-white/12 dark:bg-transparent dark:text-zinc-200"
                          >
                            <Upload className="h-3.5 w-3.5" />
                            {t.order.replace}
                          </button>
                          <button
                            type="button"
                            onClick={handleRemoveSlip}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-rose-300 px-3 text-xs font-semibold text-rose-600 dark:border-rose-500/30 dark:text-rose-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            {t.order.remove}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {errors.slipFile && (
                  <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.slipFile}
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600 dark:border-white/[0.08] dark:bg-[#08060f] dark:text-zinc-300">
                {fileShareSupported ? t.order.shareNoteSupported : t.order.shareNoteFallback}
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isSharing}
                  className="gold-cta flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-base font-extrabold tracking-wide disabled:cursor-not-allowed disabled:bg-slate-200 disabled:bg-none disabled:text-slate-500 disabled:shadow-none dark:disabled:bg-zinc-800 dark:disabled:text-zinc-400"
                >
                  <Share2 className="h-5 w-5" aria-hidden="true" />
                  {isSharing ? t.order.openingShare : t.order.orderNow}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
