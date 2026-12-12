import { CheckCircle2, Clock, MapPin, Navigation, PackageCheck, ShoppingBag } from 'lucide-react';
import { STORE_LOCATION, formatINR } from '../data/catalog';
import type { OrderRecord, ViewTab } from '../types/store';

interface OrderTrackingViewProps {
  orders: OrderRecord[];
  activeOrderId: string;
  onSelectOrder: (orderId: string) => void;
  onAdvanceOrderStatus: (orderId: string) => void;
  onNavigate: (tab: ViewTab) => void;
}

const DELIVERY_STEPS = [
  'Order Confirmed',
  'Freshly Scooped & Packed',
  'Out for Chilled Delivery',
  'Delivered',
];

const PICKUP_STEPS = [
  'Order Confirmed',
  'Freshly Scooped & Packed',
  'Ready at Flagship Counter',
  'Picked Up',
];

export function OrderTrackingView({
  orders,
  activeOrderId,
  onSelectOrder,
  onAdvanceOrderStatus,
  onNavigate,
}: OrderTrackingViewProps) {
  const order = orders.find((o) => o.id === activeOrderId) ?? orders[0];

  if (!order) {
    return (
      <section className="max-w-4xl mx-auto px-5 sm:px-6 py-14 text-center flex flex-col items-center gap-4">
        <ShoppingBag className="w-10 h-10 text-[#5C2E14]" />
        <h1 className="font-display text-3xl font-bold text-[#1D1B17]">No Active Orders Yet</h1>
        <p className="font-body text-sm text-[#52443D]">
          Place an order from our Renukoot menu to track preparation and chilled delivery live.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="px-6 py-3 rounded-full bg-[#411902] text-white font-label text-sm font-semibold hover:bg-[#5C2E14] transition-colors"
        >
          Browse Dessert Menu
        </button>
      </section>
    );
  }

  const steps = order.fulfillment === 'pickup' ? PICKUP_STEPS : DELIVERY_STEPS;

  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-6 py-10 flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-label text-xs font-semibold text-[#A5374F]">
            Live Order Tracker
          </span>
          <h1 className="font-display text-3xl font-bold text-[#1D1B17] mt-0.5">
            Order <span className="font-mono">#{order.id}</span>
          </h1>
          <p className="font-body text-sm text-[#52443D]">
            Placed {order.createdAt} ·{' '}
            {order.fulfillment === 'pickup'
              ? `Flagship Pickup (${order.pickupSlot || 'In 20 mins'})`
              : 'Insulated Dry-Ice Delivery'}
          </p>
        </div>

        {orders.length > 1 && (
          <div className="flex items-center gap-2 flex-wrap">
            {orders.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => onSelectOrder(o.id)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-xs font-medium transition-colors ${
                  o.id === order.id
                    ? 'bg-[#411902] text-white'
                    : 'bg-white border border-[#D7C2B9] text-[#52443D] hover:text-[#411902]'
                }`}
              >
                #{o.id}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Progress Stepper */}
      <div className="rounded-2xl bg-white border border-[#D7C2B9]/50 p-6 sm:p-8 shadow-sm flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <PackageCheck className="w-5 h-5 text-[#1E6B43]" />
            <span className="font-title text-base font-bold text-[#1D1B17]">
              Status: {steps[order.statusStep - 1]}
            </span>
          </div>

          {order.statusStep < 4 && (
            <button
              type="button"
              onClick={() => onAdvanceOrderStatus(order.id)}
              className="px-4 py-1.5 rounded-full border border-[#D7C2B9] text-xs font-label font-semibold text-[#411902] hover:bg-[#F9F3EB] transition-colors"
            >
              Simulate Next Stage
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {steps.map((label, idx) => {
            const stepNumber = idx + 1;
            const completed = stepNumber <= order.statusStep;
            const current = stepNumber === order.statusStep;
            return (
              <div
                key={label}
                className={`rounded-xl p-4 border transition-colors ${
                  completed
                    ? 'bg-[#F9F3EB] border-[#411902]/40'
                    : 'bg-[#FFFDF9] border-[#D7C2B9]/50 opacity-65'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-medium text-[#52443D]">
                    0{stepNumber}
                  </span>
                  {completed ? (
                    <CheckCircle2 className="w-4 h-4 text-[#1E6B43]" />
                  ) : (
                    <Clock className="w-4 h-4 text-[#85746C]" />
                  )}
                </div>
                <p
                  className={`font-title text-sm font-bold ${
                    current ? 'text-[#411902]' : 'text-[#1D1B17]'
                  }`}
                >
                  {label}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Receipt & Destination */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-7 rounded-2xl bg-white border border-[#D7C2B9]/50 p-6 shadow-sm flex flex-col gap-4">
          <h2 className="font-headline text-xl font-bold text-[#1D1B17]">Itemized Receipt</h2>
          <ul className="divide-y divide-[#D7C2B9]/40">
            {order.items.map((cartItem) => {
              const addonSum = cartItem.addons.reduce((s, a) => s + a.price, 0);
              const unitPrice = cartItem.item.price + cartItem.variant.priceDelta + addonSum;
              return (
                <li key={cartItem.cartKey} className="py-3 flex justify-between gap-4">
                  <div>
                    <p className="font-title text-sm font-bold text-[#1D1B17]">
                      {cartItem.quantity}× {cartItem.item.name}
                    </p>
                    <p className="font-body text-xs text-[#52443D]">
                      {cartItem.variant.label}
                      {cartItem.addons.length > 0 &&
                        ` · + ${cartItem.addons.map((a) => a.label).join(', ')}`}
                    </p>
                    {cartItem.giftMessage && (
                      <p className="font-body text-xs italic text-[#A5374F] mt-0.5">
                        Note: &ldquo;{cartItem.giftMessage}&rdquo;
                      </p>
                    )}
                  </div>
                  <span className="font-title text-sm font-semibold text-[#1D1B17] tabular-nums shrink-0">
                    {formatINR(unitPrice * cartItem.quantity)}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="pt-3 border-t border-[#D7C2B9]/50 flex flex-col gap-1.5 text-sm">
            <div className="flex justify-between text-[#52443D]">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatINR(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-[#1E6B43] font-medium">
                <span>Promo ({order.promoCode})</span>
                <span className="tabular-nums">−{formatINR(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#52443D]">
              <span>Insulated Gelato Pack</span>
              <span className="tabular-nums">{formatINR(order.packagingFee)}</span>
            </div>
            <div className="flex justify-between font-title text-base font-bold text-[#411902] pt-2 border-t border-[#D7C2B9]/40">
              <span>Total Paid ({order.paymentMethod.toUpperCase()})</span>
              <span className="tabular-nums">{formatINR(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 rounded-2xl bg-white border border-[#D7C2B9]/50 p-6 shadow-sm flex flex-col gap-4">
          <h2 className="font-headline text-xl font-bold text-[#1D1B17]">
            {order.fulfillment === 'pickup' ? 'Pickup Counter' : 'Delivery Details'}
          </h2>
          <div className="flex items-start gap-2.5 text-sm text-[#52443D]">
            <MapPin className="w-4 h-4 text-[#A5374F] shrink-0 mt-1" />
            <div>
              <p className="font-semibold text-[#1D1B17]">{order.customerName}</p>
              <p className="mt-0.5 leading-relaxed">
                {order.fulfillment === 'pickup'
                  ? 'One More Scoop, Shop No.2 Hindalco Shoping Mall Renukoot Sonbhadra Uttar Pradesh 231217'
                  : order.address}
              </p>
              <p className="font-mono text-xs text-[#85746C] mt-1 tabular-nums">{order.phone}</p>
              {order.fulfillment === 'pickup' && (
                <a
                  href={STORE_LOCATION.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-2.5 text-xs font-semibold text-[#411902] underline hover:text-[#5C2E14]"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions to Store</span>
                </a>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="mt-auto w-full py-2.5 rounded-full bg-[#411902] text-white font-label text-xs font-semibold hover:bg-[#5C2E14] transition-colors"
          >
            Order More Desserts
          </button>
        </div>
      </div>
    </section>
  );
}
