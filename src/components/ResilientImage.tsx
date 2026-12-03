import { useState } from 'react';
import { Flame } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  width?: number;
  height?: number;
  darkFallback?: boolean;
  eager?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = '',
  width,
  height,
  darkFallback = false,
  eager = false,
}: ResilientImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 p-4 text-center ${
          darkFallback
            ? 'bg-gradient-to-br from-chocolate-dark to-secondary text-cream-gold'
            : 'bg-gradient-to-br from-surface-container to-surface-container-high text-secondary'
        } ${wrapperClassName}`}
      >
        <Flame className="w-7 h-7 text-primary shrink-0" aria-hidden="true" />
        <span className="font-headline text-sm uppercase tracking-wide">{alt}</span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${
        darkFallback ? 'bg-chocolate-dark' : 'bg-[#F3E6D3]'
      } ${wrapperClassName}`}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 animate-pulse ${
            darkFallback ? 'bg-chocolate-dark' : 'bg-[#F3E6D3]'
          }`}
        />
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`${className} transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}
