import { ArrowLeft, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { PROMO_OFFERS, formatINR } from '../data/catalog';
import type {
  CartItem,
  CustomerProfile,
  FulfillmentMode,
  PaymentMethod,
} from '../types/store';
import { MenuMedia } from './MenuArtwork';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  appliedPromoCode: string | null;
  onApplyPromo: (code: string | null) => void;
  profile: CustomerProfile;
  onPlaceOrder: (details: {
    customerName: string;
    phone: string;
    address: string;
    fulfillment: FulfillmentMode;
    pickupSlot?: string;
    paymentMethod: PaymentMethod;
    subtotal: number;
    discount: number;
    promoCode?: string;
    packagingFee: number;
    total: number;
  }) => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  appliedPromoCode,
  onApplyPromo,
  profile,
  onPlaceOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout'>('bag');
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>('delivery');
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  const [customerName, setCustomerName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address);
  const [pickupSlot, setPickupSlot] = useState('Ready in 20 mins');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');

  useEffect(() => {
    setCustomerName(profile.name);
    setPhone(profile.phone);
    setAddress(profile.address);
  }, [profile]);

  useEffect(() => {
    if (!open) {
      setStep('bag');
      setPromoFeedback(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, entry) => {
    const addonSum = entry.addons.reduce((aSum, a) => aSum + a.price, 0);
    return sum + (entry.item.price + entry.variant.priceDelta + addonSum) * entry.quantity;
  }, 0);

  const activeOffer = appliedPromoCode
    ? PROMO_OFFERS.find((offer) => offer.code === appliedPromoCode)
    : undefined;

  let discount = 0;
  let promoEligible = false;
  if (activeOffer) {
    const scopedSubtotal = activeOffer.categoryScope
      ? items
          .filter((i) => i.item.category === activeOffer.categoryScope)
          .reduce((s, entry) => {
            const addonSum = entry.addons.reduce((a, b) => a + b.price, 0);
            return s + (entry.item.price + entry.variant.priceDelta + addonSum) * entry.quantity;
          }, 0)
      : subtotal;

    if (scopedSubtotal >= activeOffer.minSubtotal) {
      promoEligible = true;
      discount =
        activeOffer.discountType === 'percent'
          ? Math.round((scopedSubtotal * activeOffer.discountValue) / 100)
          : activeOffer.discountValue;
    }
  }

  const packagingFee = items.length > 0 ? (fulfillment === 'delivery' ? 30 : 15) : 0;
  const total = Math.max(0, subtotal - discount + packagingFee);

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) return;
    const found = PROMO_OFFERS.find((o) => o.code === cleaned);
    if (!found) {
      setPromoFeedback('Code not recognised. Try SCOOP20, BIRTHDAY, or BREW15.');
      return;
    }
    onApplyPromo(found.code);
    setPromoInput('');
    setPromoFeedback(`Code ${found.code} selected.`);
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!customerName.trim() || !phone.trim()) return;
    if (fulfillment === 'delivery' && !address.trim()) return;

    onPlaceOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      fulfillment,
      pickupSlot: fulfillment === 'pickup' ? pickupSlot : undefined,
      paymentMethod,
      subtotal,
      discount,
      promoCode: promoEligible ? activeOffer?.code : undefined,
      packagingFee,
      total,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1D1B17]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Checkout"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#FFFDF9] h-full shadow-2xl border-l border-[#D7C2B9]/60 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-white border-b border-[#D7C2B9]/50 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="w-8 h-8 rounded-full border border-[#D7C2B9] flex items-center justify-center text-[#1D1B17] hover:bg-[#F9F3EB]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-xl font-bold text-[#1D1B17]">
              {step === 'bag' ? 'Your Dessert Bag' : 'Checkout & Confirm'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-8 h-8 rounded-full border border-[#D7C2B9] flex items-center justify-center text-[#52443D] hover:bg-[#F9F3EB]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Fulfillment Toggle */}
        {items.length > 0 && (
          <div className="px-6 pt-4">
            <div className="grid grid-cols-2 p-1 rounded-full bg-[#F3EDE5]">
              <button
                type="button"
                onClick={() => setFulfillment('delivery')}
                className={`py-2 rounded-full font-label text-xs font-semibold transition-colors ${
                  fulfillment === 'delivery'
                    ? 'bg-white text-[#411902] shadow-sm'
                    : 'text-[#52443D]'
                }`}
              >
                Chilled Delivery
              </button>
              <button
                type="button"
                onClick={() => setFulfillment('pickup')}
                className={`py-2 rounded-full font-label text-xs font-semibold transition-colors ${
                  fulfillment === 'pickup'
                    ? 'bg-white text-[#411902] shadow-sm'
                    : 'text-[#52443D]'
                }`}
              >
                Renukoot Pickup
              </button>
            </div>
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
          {items.length === 0 ? (
            <div className="my-auto py-12 text-center flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-[#F9F3EB] flex items-center justify-center text-[#5C2E14]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="font-headline text-xl font-bold text-[#1D1B17]">Your bag is empty</p>
              <p className="font-body text-sm text-[#52443D] max-w-xs">
                Add artisanal scoops, slow-steeped cold coffee, or celebration cakes to get started.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-5 py-2.5 rounded-full bg-[#411902] text-white font-label text-xs font-semibold hover:bg-[#5C2E14]"
              >
                Explore Menu
              </button>
            </div>
          ) : step === 'bag' ? (
            <>
              <ul className="flex flex-col gap-3">
                {items.map((entry) => {
                  const addonSum = entry.addons.reduce((s, a) => s + a.price, 0);
                  const unitPrice = entry.item.price + entry.variant.priceDelta + addonSum;
                  return (
                    <li
                      key={entry.cartKey}
                      className="rounded-2xl bg-white border border-[#D7C2B9]/50 p-3.5 flex gap-3.5 items-start"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F9F3EB] shrink-0">
                        <MenuMedia
                          item={entry.item}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-title text-sm font-bold text-[#1D1B17] truncate">
                            {entry.item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(entry.cartKey)}
                            aria-label={`Remove ${entry.item.name}`}
                            className="text-[#85746C] hover:text-[#BA1A1A] p-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="font-body text-xs text-[#52443D] mt-0.5">
                          {entry.variant.label}
                          {entry.addons.length > 0 &&
                            ` · + ${entry.addons.map((a) => a.label).join(', ')}`}
                        </p>

                        {entry.giftMessage && (
                          <p className="font-body text-xs italic text-[#A5374F] mt-0.5 truncate">
                            &ldquo;{entry.giftMessage}&rdquo;
                          </p>
                        )}

                        <div className="flex items-center justify-between mt-2.5">
                          <div className="inline-flex items-center rounded-full border border-[#D7C2B9] bg-[#FFFDF9]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(entry.cartKey, -1)}
                              aria-label="Decrease item quantity"
                              className="w-7 h-7 flex items-center justify-center text-[#1D1B17] hover:bg-[#F9F3EB] rounded-l-full"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 font-title text-xs font-bold text-[#1D1B17] tabular-nums">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(entry.cartKey, 1)}
                              aria-label="Increase item quantity"
                              className="w-7 h-7 flex items-center justify-center text-[#1D1B17] hover:bg-[#F9F3EB] rounded-r-full"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="font-title text-sm font-bold text-[#411902] tabular-nums">
                            {formatINR(unitPrice * entry.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Promo Code Form */}
              <form onSubmit={handlePromoSubmit} className="mt-2 flex flex-col gap-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#85746C] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (e.g. SCOOP20)"
                      className="w-full pl-8 pr-3 py-2 rounded-full border border-[#D7C2B9] bg-white text-xs text-[#1D1B17] uppercase placeholder:normal-case focus:outline-none focus:ring-2 focus:ring-[#411902]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full border border-[#411902] text-[#411902] font-label text-xs font-semibold hover:bg-[#F9F3EB] transition-colors shrink-0"
                  >
                    Apply
                  </button>
                </div>

                {activeOffer && (
                  <div className="flex items-center justify-between text-xs px-3 py-2 rounded-lg bg-[#F9F3EB] text-[#411902]">
                    <span>
                      {promoEligible
                        ? `${activeOffer.code} applied (-${formatINR(discount)})`
                        : `${activeOffer.code} requires ${formatINR(activeOffer.minSubtotal)} in qualifying items`}
                    </span>
                    <button
                      type="button"
                      onClick={() => onApplyPromo(null)}
                      className="font-semibold underline ml-2"
                    >
                      Remove
                    </button>
                  </div>
                )}

                {promoFeedback && !activeOffer && (
                  <p className="text-xs text-[#A5374F] px-1">{promoFeedback}</p>
                )}
              </form>
            </>
          ) : (
            /* Checkout Form */
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-[#1D1B17]">Full Name</span>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl border border-[#D7C2B9] bg-white text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-[#1D1B17]">
                  Phone Number (For Delivery Updates)
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl border border-[#D7C2B9] bg-white text-sm text-[#1D1B17] font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#411902]"
                />
              </label>

              {fulfillment === 'delivery' ? (
                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-[#1D1B17]">
                    Renukoot Delivery Address
                  </span>
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="px-3.5 py-2 rounded-xl border border-[#D7C2B9] bg-white text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                  />
                </label>
              ) : (
                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-[#1D1B17]">
                    Renukoot Flagship Pickup Slot
                  </span>
                  <select
                    value={pickupSlot}
                    onChange={(e) => setPickupSlot(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D7C2B9] bg-white text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                  >
                    <option>Ready in 20 mins</option>
                    <option>Today, 5:00 PM – 5:30 PM</option>
                    <option>Today, 7:30 PM – 8:00 PM</option>
                    <option>Today, 9:30 PM – 10:00 PM</option>
                  </select>
                </label>
              )}

              <div className="flex flex-col gap-2">
                <span className="font-label text-xs font-semibold text-[#1D1B17]">
                  Payment Method
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'upi', label: 'UPI' },
                      { id: 'card', label: 'Card' },
                      { id: 'cod', label: 'Cash (COD)' },
                    ] as const
                  ).map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`py-2.5 px-2 rounded-xl border font-label text-xs font-semibold transition-colors ${
                        paymentMethod === method.id
                          ? 'border-[#411902] bg-[#F9F3EB] text-[#411902]'
                          : 'border-[#D7C2B9] bg-white text-[#52443D]'
                      }`}
                    >
                      {method.label}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Summary & CTA Footer */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#D7C2B9]/50 flex flex-col gap-3">
            <div className="flex flex-col gap-1.5 text-xs">
              <div className="flex justify-between text-[#52443D]">
                <span>Item Subtotal</span>
                <span className="tabular-nums font-medium">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#1E6B43] font-semibold">
                  <span>Promo Savings ({activeOffer?.code})</span>
                  <span className="tabular-nums">−{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#52443D]">
                <span>
                  {fulfillment === 'delivery'
                    ? 'Dry-Ice Insulated Delivery'
                    : 'Eco Carry Pack'}
                </span>
                <span className="tabular-nums font-medium">{formatINR(packagingFee)}</span>
              </div>
              <div className="flex justify-between text-base font-title font-bold text-[#1D1B17] pt-2 border-t border-[#D7C2B9]/40">
                <span>Total</span>
                <span className="tabular-nums text-[#411902]">{formatINR(total)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 rounded-full bg-[#411902] text-white font-label text-sm font-semibold hover:bg-[#5C2E14] transition-colors shadow-sm"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full py-3.5 rounded-full bg-[#411902] text-white font-label text-sm font-semibold hover:bg-[#5C2E14] transition-colors shadow-sm tabular-nums"
              >
                Place Order · {formatINR(total)}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
