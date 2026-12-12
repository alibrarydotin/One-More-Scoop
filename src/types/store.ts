export type CategoryId = 'ice-cream' | 'cold-coffee' | 'pasta' | 'cakes' | 'waffles';

export type DietaryTag = 'Pure Veg' | 'Eggless' | 'Nut-Free' | 'Vegan';

export type ViewTab =
  | 'home'
  | 'menu'
  | 'top-picks'
  | 'events'
  | 'offers'
  | 'reviews'
  | 'about'
  | 'contact'
  | 'tracking'
  | 'updates';

export interface VariantOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface AddonOption {
  id: string;
  label: string;
  price: number;
}

export interface DishArtworkSpec {
  bgFrom: string;
  bgTo: string;
  accent: string;
  secondary: string;
  motif: 'scoop' | 'coffee' | 'pasta' | 'cake' | 'waffle';
  note: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  description: string;
  price: number;
  image?: string;
  artwork?: DishArtworkSpec;
  dietary: DietaryTag[];
  bestSeller?: boolean;
  variants: VariantOption[];
  addons: AddonOption[];
}

export interface CategoryInfo {
  id: CategoryId;
  title: string;
  subtitle: string;
  image: string;
  itemCountLabel: string;
}

export interface CartItem {
  cartKey: string;
  item: MenuItem;
  variant: VariantOption;
  addons: AddonOption[];
  giftMessage?: string;
  quantity: number;
}

export interface PromoOffer {
  code: string;
  title: string;
  description: string;
  discountType: 'percent' | 'flat';
  discountValue: number;
  minSubtotal: number;
  categoryScope?: CategoryId;
  validUntil: string;
}

export interface BulkPackage {
  id: string;
  title: string;
  audience: string;
  savingsBadge: string;
  startingPrice: number;
  includes: string[];
  defaultGuests: string;
  defaultType: string;
}

export interface OrganizedEvent {
  id: string;
  title: string;
  subtitle: string;
  venue: string;
  guestCount: string;
  setupHighlights: string;
  image: string;
  categoryTag: string;
}

export type FulfillmentMode = 'delivery' | 'pickup';

export type PaymentMethod = 'upi' | 'card' | 'cod';

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  fulfillment: FulfillmentMode;
  pickupSlot?: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  packagingFee: number;
  total: number;
  statusStep: 1 | 2 | 3 | 4;
}

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  rewardsPoints: number;
}

export type ReviewTopic =
  | 'Ice Cream & Waffles'
  | 'Pasta & Cold Coffee'
  | 'Events & Bulk Orders'
  | 'Cakes & Gifting';

export interface CustomerTestimonial {
  id: string;
  customerName: string;
  locality: string;
  occasionOrOrder: string;
  topic: ReviewTopic;
  rating: 5 | 4;
  quote: string;
  visitDate: string;
  featured?: boolean;
}

export interface LovedProductRank {
  rank: number;
  itemId: string;
  crownTitle: string;
  ordersThisMonth: number;
  reorderRate: string;
  rating: string;
  whyCustomersLoveIt: string;
  bestPairNote: string;
  popularityTag: string;
}

export interface LovedCombo {
  id: string;
  title: string;
  subtitle: string;
  itemIds: string[];
  comboTag: string;
}
