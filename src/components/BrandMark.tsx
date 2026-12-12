import { useState } from 'react';
import { IceCreamCone } from 'lucide-react';

export function BrandLogoMark({ className = 'w-16 h-12' }: { className?: string }) {
  return (
    <div
      className={`${className} rounded-md bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden`}
    >
      <img
        src="/assets/aistudio/One_More_Scoop_58ed9884.png"
        alt="One More Scoop Official Logo"
        className="w-full h-full object-contain"
      />
    </div>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SafeImage({ src, alt, className = 'w-full h-full object-cover' }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-[#F9F3EB] via-[#F4DED5] to-[#FFD9DD]/60 flex flex-col items-center justify-center p-4 text-center gap-2"
        role="img"
        aria-label={alt}
      >
        <IceCreamCone className="w-8 h-8 text-[#5C2E14]/70" strokeWidth={1.6} />
        <span className="font-title text-xs font-semibold text-[#411902]/80 line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
