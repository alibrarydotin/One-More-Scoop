import type { ViewTab } from '../types/store';
import { BrandLogoMark } from './BrandMark';

interface FooterProps {
  onNavigate: (tab: ViewTab) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#411902] text-white py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <BrandLogoMark className="w-24 h-16 p-1.5" />
            <div>
              <span className="font-display text-lg font-bold text-white block leading-tight">
                One More Scoop
              </span>
              <span className="font-label text-xs text-[#FFD9DD]">
                A Little More Happiness!
              </span>
            </div>
          </div>
          <p className="font-body text-xs leading-relaxed text-[#FFE6D8] max-w-prose">
            A Little More Happiness! Crafted fresh daily at our Renukoot Flagship outlet in
            Hindalco Shopping Mall, Sonbhadra.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-title text-base font-semibold text-white">Quick Links</h3>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="text-left font-body text-xs text-[#FFE6D8] hover:underline w-fit"
          >
            Full Café & Dessert Menu
          </button>
          <button
            type="button"
            onClick={() => onNavigate('top-picks')}
            className="text-left font-body text-xs text-[#FFE6D8] hover:underline w-fit"
          >
            Most Loved Products
          </button>
          <button
            type="button"
            onClick={() => onNavigate('events')}
            className="text-left font-body text-xs text-[#FFE6D8] hover:underline w-fit"
          >
            One More Scoop Events
          </button>
          <button
            type="button"
            onClick={() => onNavigate('offers')}
            className="text-left font-body text-xs text-[#FFE6D8] hover:underline w-fit"
          >
            Offers & Bulk Orders
          </button>
          <button
            type="button"
            onClick={() => onNavigate('reviews')}
            className="text-left font-body text-xs text-[#FFE6D8] hover:underline w-fit"
          >
            Customer Reviews
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="text-left font-body text-xs text-[#FFE6D8] hover:underline w-fit"
          >
            Our Story
          </button>
          <button
            type="button"
            onClick={() => onNavigate('tracking')}
            className="text-left font-body text-xs text-[#FFE6D8] hover:underline w-fit"
          >
            Track Your Order
          </button>
          <button
            type="button"
            onClick={() => onNavigate('updates')}
            className="text-left font-body text-xs text-[#FEB693] hover:underline w-fit"
          >
            Updates &amp; Admin Sync Link
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-title text-base font-semibold text-white">Flagship Outlet</h3>
          <p className="font-body text-xs text-[#FFE6D8]">
            Shop No.2 Hindalco Shoping Mall Renukoot Sonbhadra Uttar Pradesh 231217
          </p>
          <p className="font-body text-xs text-[#FFE6D8]">Daily: 10:30 AM – 10:30 PM</p>
          <p className="font-mono text-xs text-[#FEB693] tabular-nums">+91 8417990890</p>
        </div>
      </div>
    </footer>
  );
}
