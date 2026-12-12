import { APIProvider } from '@vis.gl/react-google-maps';
import { useEffect, useState, type ReactNode } from 'react';
import { AccountModal } from './components/AccountModal';
import { AboutView, ContactView } from './components/AboutContactView';
import { CartDrawer } from './components/CartDrawer';
import { EventsView } from './components/EventsView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { MenuView } from './components/MenuView';
import { MostLovedView } from './components/MostLovedView';
import { OffersView, type BulkInquiryPreset } from './components/OffersView';
import { OrderTrackingView } from './components/OrderTrackingView';
import { ProductModal } from './components/ProductModal';
import { StoreUpdatesView } from './components/StoreUpdatesView';
import { TestimonialsView } from './components/TestimonialsView';
import {
  CUSTOMER_TESTIMONIALS,
  DEFAULT_CART_ITEMS,
  DEFAULT_PROFILE,
  INITIAL_ORDERS,
} from './data/catalog';
import type {
  AddonOption,
  CartItem,
  CategoryId,
  CustomerProfile,
  CustomerTestimonial,
  FulfillmentMode,
  MenuItem,
  OrderRecord,
  PaymentMethod,
  VariantOption,
  ViewTab,
} from './types/store';

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function MapsWrapper({ children }: { children: ReactNode }) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const hasKey = Boolean(apiKey && apiKey !== 'MY_GOOGLE_MAPS_API_KEY');
  if (!hasKey || !apiKey) {
    return <>{children}</>;
  }
  return (
    <APIProvider apiKey={apiKey} libraries={['marker']} language="en" region="IN">
      {children}
    </APIProvider>
  );
}

const VALID_TABS: ViewTab[] = [
  'home',
  'menu',
  'top-picks',
  'events',
  'offers',
  'reviews',
  'about',
  'contact',
  'tracking',
  'updates',
];

function getInitialTabFromUrl(): ViewTab {
  if (typeof window === 'undefined') return 'home';
  const paramView = new URLSearchParams(window.location.search).get('view') as ViewTab | null;
  if (paramView && VALID_TABS.includes(paramView)) return paramView;
  const hashView = window.location.hash.replace(/^#/, '') as ViewTab;
  if (hashView && VALID_TABS.includes(hashView)) return hashView;
  return 'home';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>(getInitialTabFromUrl);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace(/^#/, '') as ViewTab;
      if (next && VALID_TABS.includes(next)) {
        setActiveTab(next);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const [cart, setCart] = useState<CartItem[]>(() =>
    loadStorage('oms_cart_v1', DEFAULT_CART_ITEMS)
  );
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(() =>
    loadStorage('oms_promo_v1', null)
  );
  const [profile, setProfile] = useState<CustomerProfile>(() =>
    loadStorage('oms_profile_v1', DEFAULT_PROFILE)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadStorage('oms_orders_v1', INITIAL_ORDERS)
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    loadStorage('oms_favorites_v1', ['belgian-dark-truffle', 'hazelnut-caramel-brew'])
  );
  const [reviews, setReviews] = useState<CustomerTestimonial[]>(() =>
    loadStorage('oms_reviews_v1', CUSTOMER_TESTIMONIALS)
  );

  const [activeOrderId, setActiveOrderId] = useState<string>(() => orders[0]?.id ?? 'OMS-4821');
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [inspectingItem, setInspectingItem] = useState<MenuItem | null>(null);
  const [bulkPreset, setBulkPreset] = useState<BulkInquiryPreset | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem('oms_cart_v1', JSON.stringify(cart));
      window.localStorage.setItem('oms_promo_v1', JSON.stringify(appliedPromoCode));
      window.localStorage.setItem('oms_profile_v1', JSON.stringify(profile));
      window.localStorage.setItem('oms_orders_v1', JSON.stringify(orders));
      window.localStorage.setItem('oms_favorites_v1', JSON.stringify(favorites));
      window.localStorage.setItem('oms_reviews_v1', JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart, appliedPromoCode, profile, orders, favorites, reviews]);

  const cartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleNavigate = (tab: ViewTab) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      const targetHash = `#${tab}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCategoryFromHome = (category: CategoryId) => {
    setSelectedCategory(category);
    handleNavigate('menu');
  };

  const addToCart = (
    item: MenuItem,
    variant: VariantOption,
    addons: AddonOption[],
    quantity: number,
    giftMessage?: string
  ) => {
    const addonIds = addons
      .map((a) => a.id)
      .sort()
      .join(',');
    const cartKey = `${item.id}__${variant.id}__${addonIds}__${giftMessage || ''}`;

    setCart((prev) => {
      const existing = prev.find((entry) => entry.cartKey === cartKey);
      if (existing) {
        return prev.map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry
        );
      }
      return [...prev, { cartKey, item, variant, addons, giftMessage, quantity }];
    });
  };

  const handleQuickAdd = (item: MenuItem) => {
    addToCart(item, item.variants[0], [], 1);
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  };

  const handleToggleFavorite = (itemId: string) => {
    setFavorites((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const handleApplyOffer = (code: string) => {
    setAppliedPromoCode(code);
    setCartOpen(true);
  };

  const handlePlaceOrder = (details: {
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
  }) => {
    const orderNum = `OMS-${Math.floor(4900 + Math.random() * 5000)}`;
    const newOrder: OrderRecord = {
      id: orderNum,
      createdAt: 'Just now',
      customerName: details.customerName,
      phone: details.phone,
      address: details.address,
      fulfillment: details.fulfillment,
      pickupSlot: details.pickupSlot,
      paymentMethod: details.paymentMethod,
      items: cart,
      subtotal: details.subtotal,
      discount: details.discount,
      promoCode: details.promoCode,
      packagingFee: details.packagingFee,
      total: details.total,
      statusStep: 1,
    };

    const earnedPoints = Math.max(10, Math.round(details.total / 20));
    setOrders((prev) => [newOrder, ...prev]);
    setProfile((prev) => ({
      ...prev,
      rewardsPoints: prev.rewardsPoints + earnedPoints,
    }));
    setCart([]);
    setAppliedPromoCode(null);
    setActiveOrderId(orderNum);
    setCartOpen(false);
    handleNavigate('tracking');
  };

  const handleAdvanceOrderStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId && o.statusStep < 4
          ? { ...o, statusStep: (o.statusStep + 1) as 1 | 2 | 3 | 4 }
          : o
      )
    );
  };

  return (
    <MapsWrapper>
      <div className="min-h-screen flex flex-col bg-[#FFF8F0] text-[#1D1B17]">
        {quotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}
        <Header
          activeTab={activeTab}
          onNavigate={handleNavigate}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
          onOpenAccount={() => setAccountOpen(true)}
        />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onSelectCategory={handleSelectCategoryFromHome}
            onQuickAdd={handleQuickAdd}
            onInspectItem={setInspectingItem}
            reviews={reviews}
          />
        )}

        {activeTab === 'menu' && (
          <MenuView
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onQuickAdd={handleQuickAdd}
            onInspectItem={setInspectingItem}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {activeTab === 'top-picks' && (
          <MostLovedView
            onQuickAdd={handleQuickAdd}
            onInspectItem={setInspectingItem}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'events' && (
          <EventsView
            onNavigate={handleNavigate}
            onBookEvent={(preset) => {
              setBulkPreset(preset);
              handleNavigate('offers');
            }}
          />
        )}

        {activeTab === 'offers' && (
          <OffersView
            appliedPromoCode={appliedPromoCode}
            onApplyPromo={handleApplyOffer}
            rewardsPoints={profile.rewardsPoints}
            onNavigate={handleNavigate}
            bulkPreset={bulkPreset}
            onClearBulkPreset={() => setBulkPreset(null)}
          />
        )}

        {activeTab === 'reviews' && (
          <TestimonialsView
            reviews={reviews}
            onAddReview={(newRev) => {
              setReviews((prev) => [
                {
                  ...newRev,
                  id: `rev-${Date.now()}`,
                  visitDate: 'Just now',
                },
                ...prev,
              ]);
            }}
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'about' && <AboutView onNavigate={handleNavigate} />}

        {activeTab === 'contact' && <ContactView />}

        {activeTab === 'tracking' && (
          <OrderTrackingView
            orders={orders}
            activeOrderId={activeOrderId}
            onSelectOrder={setActiveOrderId}
            onAdvanceOrderStatus={handleAdvanceOrderStatus}
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'updates' && (
          <StoreUpdatesView reviews={reviews} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProductModal
        item={inspectingItem}
        onClose={() => setInspectingItem(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        appliedPromoCode={appliedPromoCode}
        onApplyPromo={setAppliedPromoCode}
        profile={profile}
        onPlaceOrder={handlePlaceOrder}
      />

      <AccountModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        profile={profile}
        onUpdateProfile={setProfile}
        orders={orders}
        favorites={favorites}
        onQuickAdd={handleQuickAdd}
        onTrackOrder={(orderId) => {
          setActiveOrderId(orderId);
          handleNavigate('tracking');
        }}
      />
      </div>
    </MapsWrapper>
  );
}
