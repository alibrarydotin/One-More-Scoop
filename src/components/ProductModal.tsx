import { Check, Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatINR } from '../data/catalog';
import type { AddonOption, MenuItem, VariantOption } from '../types/store';
import { MenuMedia } from './MenuArtwork';

interface ProductModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (
    item: MenuItem,
    variant: VariantOption,
    addons: AddonOption[],
    quantity: number,
    giftMessage?: string
  ) => void;
}

export function ProductModal({ item, onClose, onAddToCart }: ProductModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<VariantOption | null>(null);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [giftMessage, setGiftMessage] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (item) {
      setSelectedVariant(item.variants[0]);
      setSelectedAddonIds([]);
      setGiftMessage('');
      setQuantity(1);
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item || !selectedVariant) return null;

  const selectedAddons = item.addons.filter((a) => selectedAddonIds.includes(a.id));
  const unitPrice =
    item.price +
    selectedVariant.priceDelta +
    selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const totalPrice = unitPrice * quantity;

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const handleConfirm = () => {
    onAddToCart(item, selectedVariant, selectedAddons, quantity, giftMessage.trim() || undefined);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D1B17]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customiser-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white border border-[#D7C2B9]/60 shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 sm:grid-cols-12 overflow-y-auto">
          <div className="sm:col-span-5 bg-[#F9F3EB] min-h-[220px] relative">
            <MenuMedia
              item={item}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close customisation modal"
              className="sm:hidden absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-[#1D1B17] flex items-center justify-center shadow-sm"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="sm:col-span-7 p-6 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-label text-xs font-semibold text-[#A5374F]">
                  {item.categoryLabel}
                  {item.dietary.length > 0 ? ` · ${item.dietary.join(' · ')}` : ''}
                </p>
                <h2
                  id="customiser-title"
                  className="font-display text-2xl font-bold text-[#1D1B17] mt-0.5"
                >
                  {item.name}
                </h2>
                <p className="font-body text-xs text-[#52443D] mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close customisation modal"
                className="hidden sm:inline-flex w-8 h-8 rounded-full border border-[#D7C2B9] items-center justify-center text-[#52443D] hover:bg-[#F9F3EB] shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Portion / Variant Selector */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-semibold text-[#1D1B17]">
                Choose Size or Style
              </span>
              <div className="flex flex-col gap-2">
                {item.variants.map((variant) => {
                  const active = selectedVariant.id === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between transition-colors ${
                        active
                          ? 'border-[#411902] bg-[#F9F3EB]'
                          : 'border-[#D7C2B9]/60 bg-white hover:bg-[#FFF8F0]'
                      }`}
                    >
                      <span className="font-body text-sm font-medium text-[#1D1B17]">
                        {variant.label}
                      </span>
                      <span className="font-title text-xs font-semibold text-[#411902] tabular-nums">
                        {variant.priceDelta > 0 ? `+${formatINR(variant.priceDelta)}` : 'Included'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add-ons */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-semibold text-[#1D1B17]">
                Toppings & Pairings (Optional)
              </span>
              <div className="flex flex-col gap-2">
                {item.addons.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`w-full px-3.5 py-2 rounded-xl border text-left flex items-center justify-between transition-colors ${
                        checked
                          ? 'border-[#411902] bg-[#F9F3EB]'
                          : 'border-[#D7C2B9]/60 bg-white hover:bg-[#FFF8F0]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 font-body text-xs font-medium text-[#1D1B17]">
                        <span
                          className={`w-4 h-4 rounded border flex items-center justify-center ${
                            checked
                              ? 'bg-[#411902] border-[#411902] text-white'
                              : 'border-[#85746C] bg-white'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                        </span>
                        {addon.label}
                      </span>
                      <span className="font-title text-xs font-semibold text-[#411902] tabular-nums">
                        +{formatINR(addon.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Gift Message */}
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-[#1D1B17]">
                Gift Message or Plaque Note (Optional)
              </span>
              <input
                type="text"
                maxLength={60}
                value={giftMessage}
                onChange={(e) => setGiftMessage(e.target.value)}
                placeholder="e.g. Happy Birthday Meera!"
                className="px-3.5 py-2 rounded-lg border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] placeholder:text-[#85746C] focus:outline-none focus:ring-2 focus:ring-[#411902]"
              />
            </label>

            {/* Footer Action Bar */}
            <div className="pt-3 border-t border-[#D7C2B9]/50 flex items-center justify-between gap-3">
              <div className="inline-flex items-center rounded-full border border-[#D7C2B9] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 flex items-center justify-center text-[#1D1B17] hover:bg-[#F9F3EB] rounded-l-full"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 font-title text-sm font-bold text-[#1D1B17] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-9 h-9 flex items-center justify-center text-[#1D1B17] hover:bg-[#F9F3EB] rounded-r-full"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 py-3 px-5 rounded-full bg-[#411902] text-white font-label text-sm font-semibold hover:bg-[#5C2E14] transition-colors flex items-center justify-center gap-2 tabular-nums"
              >
                <span>Add to Cart</span>
                <span aria-hidden="true">·</span>
                <span>{formatINR(totalPrice)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
