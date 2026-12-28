import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  dark?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  dark = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 p-6 text-center ${
          dark
            ? 'bg-gradient-to-br from-[#131926] to-[#1E293B] text-slate-300'
            : 'bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600'
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-6 h-6 opacity-60" aria-hidden="true" />
        {fallbackTitle && (
          <span className="text-xs font-medium tracking-tight max-w-[200px]">
            {fallbackTitle}
          </span>
        )}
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
      loading="lazy"
    />
  );
}
