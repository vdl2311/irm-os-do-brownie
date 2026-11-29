'use client';

import {useState} from 'react';
import Image from 'next/image';
import {Users} from 'lucide-react';

interface BrownieImageProps {
  src: string;
  alt: string;
  sizes: string;
  fallbackLabel?: string;
  priority?: boolean;
  className?: string;
}

export default function BrownieImage({
  src,
  alt,
  sizes,
  fallbackLabel,
  priority = false,
  className = 'object-cover',
}: BrownieImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative h-full w-full flex items-center justify-center bg-[#fff3d1]">
      <div className="flex flex-col items-center justify-center gap-2 px-5 text-center select-none">
        <div className="h-12 w-12 rounded-full bg-[#f7c948]/40 flex items-center justify-center text-[#492519]">
          <Users className="h-6 w-6" aria-hidden="true" />
        </div>
        {fallbackLabel ? (
          <span className="text-xs font-bold leading-snug text-[#6c412d]">
            {fallbackLabel}
          </span>
        ) : null}
      </div>

      {!hasError && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          referrerPolicy="no-referrer"
          className={`${className} z-10`}
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
}
