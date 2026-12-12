import { Menu, ShoppingBag, User, X } from 'lucide-react';
import { useState } from 'react';
import type { ViewTab } from '../types/store';
import { BrandLogoMark } from './BrandMark';

interface HeaderProps {
  activeTab: ViewTab;
  onNavigate: (tab: ViewTab) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAccount: () => void;
}

const NAV_LINKS: { id: ViewTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'top-picks', label: 'Top Picks' },
  { id: 'events', label: 'Events' },
  { id: 'offers', label: 'Offers' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
];

export function Header({
  activeTab,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenAccount,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (tab: ViewTab) => {
    onNavigate(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#D7C2B9]/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-3 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Mark + Single-Line Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#411902] rounded-md"
        >
          <BrandLogoMark className="w-16 h-12" />
          <span className="font-display text-lg font-bold text-[#411902] whitespace-nowrap shrink-0">
            One More Scoop
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Website Navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-sm font-semibold whitespace-nowrap shrink-0 pb-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#411902] rounded-sm ${
                  isActive
                    ? 'text-[#411902] border-b-2 border-[#411902]'
                    : 'text-[#52443D] hover:text-[#411902] border-b-2 border-transparent'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Account & Primary Cart Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAccount}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#D7C2B9] text-[#1D1B17] font-label text-xs font-semibold hover:bg-[#F9F3EB] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#411902]"
          >
            <User className="w-4 h-4" strokeWidth={1.8} />
            <span>Account</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-[#411902] text-white font-label text-sm font-semibold shadow-sm hover:bg-[#5C2E14] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#411902] focus-visible:ring-offset-2"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
            <span>
              Cart (<span className="tabular-nums">{cartCount}</span>)
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D7C2B9] text-[#1D1B17] hover:bg-[#F9F3EB] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#D7C2B9]/50 bg-white px-5 py-4 flex flex-col gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg font-label text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#F9F3EB] text-[#411902]'
                    : 'text-[#52443D] hover:bg-[#F9F3EB]/60 hover:text-[#411902]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAccount();
            }}
            className="sm:hidden w-full text-left px-3 py-2.5 rounded-lg font-label text-sm font-semibold text-[#52443D] hover:bg-[#F9F3EB]/60 hover:text-[#411902] flex items-center gap-2"
          >
            <User className="w-4 h-4" />
            <span>Account & Saved Orders</span>
          </button>
        </div>
      )}
    </header>
  );
}
