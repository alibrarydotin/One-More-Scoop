import { Award, Heart, MapPin, Package, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { MENU_ITEMS, formatINR } from '../data/catalog';
import type { CustomerProfile, MenuItem, OrderRecord } from '../types/store';
import { MenuMedia } from './MenuArtwork';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
  profile: CustomerProfile;
  onUpdateProfile: (next: CustomerProfile) => void;
  orders: OrderRecord[];
  favorites: string[];
  onQuickAdd: (item: MenuItem) => void;
  onTrackOrder: (orderId: string) => void;
}

export function AccountModal({
  open,
  onClose,
  profile,
  onUpdateProfile,
  orders,
  favorites,
  onQuickAdd,
  onTrackOrder,
}: AccountModalProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address);

  useEffect(() => {
    setName(profile.name);
    setPhone(profile.phone);
    setAddress(profile.address);
  }, [profile]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const favoriteItems = MENU_ITEMS.filter((item) => favorites.includes(item.id));

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      name: name.trim() || profile.name,
      phone: phone.trim() || profile.phone,
      address: address.trim() || profile.address,
    });
    setEditing(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D1B17]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-[#FFFDF9] border border-[#D7C2B9]/60 shadow-xl overflow-hidden max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-white border-b border-[#D7C2B9]/50 flex items-center justify-between">
          <h2 id="account-modal-title" className="font-display text-2xl font-bold text-[#1D1B17]">
            Your Scoop Account
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="w-8 h-8 rounded-full border border-[#D7C2B9] flex items-center justify-center text-[#52443D] hover:bg-[#F9F3EB]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex flex-col gap-6">
          {/* Profile & Points Card */}
          <div className="rounded-2xl bg-white border border-[#D7C2B9]/50 p-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-title text-lg font-bold text-[#1D1B17]">{profile.name}</h3>
                <p className="font-body text-xs text-[#52443D]">{profile.email}</p>
                <p className="font-mono text-xs text-[#85746C] mt-0.5 tabular-nums">
                  {profile.phone}
                </p>
              </div>

              <div className="flex items-center gap-2 bg-[#F9F3EB] px-3.5 py-2 rounded-xl border border-[#D7C2B9]/50">
                <Award className="w-4 h-4 text-[#A5374F]" />
                <span className="font-title text-sm font-bold text-[#411902] tabular-nums">
                  {profile.rewardsPoints} Scoop Points
                </span>
              </div>
            </div>

            {editing ? (
              <form onSubmit={handleSave} className="flex flex-col gap-3 pt-2 border-t border-[#D7C2B9]/40">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="px-3 py-2 rounded-lg border border-[#D7C2B9] text-sm"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone"
                    className="px-3 py-2 rounded-lg border border-[#D7C2B9] text-sm font-mono"
                  />
                </div>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Saved Renukoot Address"
                  className="px-3 py-2 rounded-lg border border-[#D7C2B9] text-sm"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-full bg-[#411902] text-white font-label text-xs font-semibold"
                  >
                    Save Details
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="px-4 py-1.5 rounded-full border border-[#D7C2B9] text-xs font-label font-semibold text-[#52443D]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex items-start justify-between gap-3 pt-3 border-t border-[#D7C2B9]/40">
                <div className="flex items-start gap-2 text-xs text-[#52443D]">
                  <MapPin className="w-4 h-4 text-[#A5374F] shrink-0 mt-0.5" />
                  <span>{profile.address}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="font-label text-xs font-semibold text-[#411902] hover:underline shrink-0"
                >
                  Edit
                </button>
              </div>
            )}
          </div>

          {/* Saved Favorites */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#A5374F]" />
              <h3 className="font-headline text-lg font-bold text-[#1D1B17]">Saved Favorites</h3>
            </div>
            {favoriteItems.length === 0 ? (
              <p className="font-body text-xs text-[#52443D] bg-white rounded-xl p-4 border border-[#D7C2B9]/50">
                Tap the heart icon on any dessert in the Menu to save your favourites here.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {favoriteItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl bg-white border border-[#D7C2B9]/50 p-3 flex items-center gap-3"
                  >
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#F9F3EB] shrink-0">
                      <MenuMedia item={item} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-title text-sm font-bold text-[#1D1B17] truncate">
                        {item.name}
                      </p>
                      <p className="font-body text-xs text-[#411902] tabular-nums">
                        {formatINR(item.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(item)}
                      className="px-3 py-1.5 rounded-full bg-[#411902] text-white font-label text-xs font-semibold shrink-0"
                    >
                      Add
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Orders */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-[#411902]" />
              <h3 className="font-headline text-lg font-bold text-[#1D1B17]">Recent Orders</h3>
            </div>
            <div className="flex flex-col gap-2.5">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl bg-white border border-[#D7C2B9]/50 p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#411902]">#{order.id}</p>
                    <p className="font-body text-xs text-[#52443D]">
                      {order.createdAt} · {order.items.reduce((s, i) => s + i.quantity, 0)} items ·{' '}
                      <span className="font-semibold text-[#1D1B17] tabular-nums">
                        {formatINR(order.total)}
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onTrackOrder(order.id);
                      onClose();
                    }}
                    className="px-3.5 py-1.5 rounded-full border border-[#D7C2B9] font-label text-xs font-semibold text-[#411902] hover:bg-[#F9F3EB]"
                  >
                    Track Order
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
