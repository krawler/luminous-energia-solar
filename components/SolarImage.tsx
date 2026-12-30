'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Sun } from 'lucide-react';

interface SolarImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  priority?: boolean;
  sizes?: string;
}

export default function SolarImage({
  src,
  alt,
  className = '',
  objectPosition = 'object-center',
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
}: SolarImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary-container via-surface-container-low to-secondary-container text-on-surface-variant p-6 text-center ${className}`}
      >
        <Sun className="w-8 h-8 text-primary" aria-hidden="true" />
        <span className="text-sm font-medium text-on-surface">{alt}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover ${objectPosition} ${className}`}
    />
  );
}
