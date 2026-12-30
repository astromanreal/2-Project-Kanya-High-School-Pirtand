import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface MediaFrameProps {
  src?: string | null;
  alt: string;
  aspectClass?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

export function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  imgClassName = 'object-cover',
  fallbackTitle,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-gradient-to-br from-[#0F1F3D] via-[#182F59] to-[#224075] ${aspectClass} flex flex-col items-center justify-center p-6 text-center`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#C8923E]/40 bg-[#0F1F3D]/50 text-[#EBD4AA]">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-serif text-base text-white/95">
          {fallbackTitle || alt}
        </p>
        <p className="mt-1 text-xs text-white/70">
          Upgraded +2 Project Kanya HS Pirtand
        </p>
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden bg-[#E8ECF4] ${aspectClass}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full ${imgClassName} transition-transform duration-500`}
      />
    </div>
  );
}
