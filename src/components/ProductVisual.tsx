import { useId, useState } from 'react';
import type { DiamondTier, ProductCategory } from '../config/storeConfig';
import { DiamondGraphic } from './DiamondGraphic';

interface ProductVisualProps {
  category: ProductCategory;
  tier: DiamondTier;
  imagePath?: string;
  alt?: string;
  className?: string;
}

export function ProductVisual({
  category,
  tier,
  imagePath,
  alt = 'Free Fire product artwork',
  className = 'h-full w-full',
}: ProductVisualProps) {
  const uid = useId().replace(/:/g, '');
  const [imgFailed, setImgFailed] = useState(false);

  if (imagePath && !imgFailed) {
    return (
      <img
        src={imagePath}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`${className} rounded-xl object-cover object-center`}
      />
    );
  }

  if (category === 'diamonds') {
    return <DiamondGraphic tier={tier} className={className} />;
  }

  if (category === 'memberships') {
    return (
      <svg viewBox="0 0 120 90" className={className} aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="52%" r="46%">
            <stop offset="0%" stopColor="#f5b82e" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#7c3aed" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#06050a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="45%" stopColor="#f5b82e" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
          <linearGradient id={`${uid}-gem`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e879f9" />
            <stop offset="100%" stopColor="#6d28d9" />
          </linearGradient>
        </defs>
        <ellipse cx="60" cy="48" rx="48" ry="34" fill={`url(#${uid}-glow)`} />
        <path
          d="M28,60 L24,30 L44,44 L60,20 L76,44 L96,30 L92,60 Z"
          fill={`url(#${uid}-gold)`}
          stroke="#fef3c7"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <rect
          x="28"
          y="60"
          width="64"
          height="10"
          rx="3"
          fill={`url(#${uid}-gold)`}
          stroke="#fef3c7"
          strokeWidth="1.2"
        />
        <polygon points="60,34 67,46 60,55 53,46" fill={`url(#${uid}-gem)`} stroke="#fdf4ff" strokeWidth="1" />
        <circle cx="43" cy="52" r="3" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="0.9" />
        <circle cx="77" cy="52" r="3" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="0.9" />
        <circle cx="60" cy="18" r="3.5" fill="#fef08a" />
        <circle cx="23" cy="28" r="2.6" fill="#fde68a" />
        <circle cx="97" cy="28" r="2.6" fill="#fde68a" />
      </svg>
    );
  }

  if (category === 'level-up') {
    return (
      <svg viewBox="0 0 120 90" className={className} aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="54%" r="45%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.46" />
            <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#06050a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-body`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f3e8ff" />
            <stop offset="45%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#4c1d95" />
          </linearGradient>
          <linearGradient id={`${uid}-flame`} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <ellipse cx="60" cy="48" rx="46" ry="33" fill={`url(#${uid}-glow)`} />
        <path d="M28,62 L60,34 L92,62" fill="none" stroke="#f5b82e" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        <path d="M52,61 L60,82 L68,61 Z" fill={`url(#${uid}-flame)`} />
        <path d="M46,49 L34,63 L48,60 Z" fill="#f5b82e" stroke="#fef3c7" strokeWidth="0.9" />
        <path d="M74,49 L86,63 L72,60 Z" fill="#f5b82e" stroke="#fef3c7" strokeWidth="0.9" />
        <path
          d="M60,14 C72,26 76,42 74,60 L46,60 C44,42 48,26 60,14 Z"
          fill={`url(#${uid}-body)`}
          stroke="#e9d5ff"
          strokeWidth="1.4"
        />
        <circle cx="60" cy="39" r="7" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.8" />
        <circle cx="58" cy="37" r="2" fill="#ffffff" fillOpacity="0.9" />
      </svg>
    );
  }

  if (category === 'likes') {
    return (
      <svg viewBox="0 0 120 90" className={className} aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="46%">
            <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.4" />
            <stop offset="65%" stopColor="#ec4899" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#06050a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-heart`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fda4af" />
            <stop offset="45%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
        </defs>
        <ellipse cx="60" cy="48" rx="46" ry="33" fill={`url(#${uid}-glow)`} />
        <path
          d="M28,36 C28,31 35,31 35,36 C35,40 28,44 28,44 C28,44 21,40 21,36 C21,31 28,31 28,36 Z"
          fill="#fb7185"
          fillOpacity="0.75"
        />
        <path
          d="M92,31 C92,27 98,27 98,31 C98,34 92,38 92,38 C92,38 86,34 86,31 C86,27 92,27 92,31 Z"
          fill="#f5b82e"
          fillOpacity="0.9"
        />
        <path
          d="M60,72 C60,72 28,53 28,34 C28,22 39,16 49,21 C54,23 58,28 60,32 C62,28 66,23 71,21 C81,16 92,22 92,34 C92,53 60,72 60,72 Z"
          fill={`url(#${uid}-heart)`}
          stroke="#ffe4e6"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M38,32 C38,26 44,24 48,27"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.75"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 90" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="54%" r="46%">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.46" />
          <stop offset="55%" stopColor="#a855f7" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#06050a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-outer`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="48%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#9333ea" />
        </linearGradient>
        <linearGradient id={`${uid}-inner`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="48" rx="46" ry="34" fill={`url(#${uid}-glow)`} />
      <polygon
        points="60,12 91,29 91,61 60,78 29,61 29,29"
        fill="#1a1030"
        fillOpacity="0.55"
        stroke="#f5b82e"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path
        d="M61,16 C64,29 79,34 78,52 C77,64 69,72 60,72 C49,72 41,63 42,50 C43,40 48,36 51,31 C52,37 56,39 56,39 C54,30 57,23 61,16 Z"
        fill={`url(#${uid}-outer)`}
        stroke="#fef3c7"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M60,39 C64,46 70,49 69,58 C68,64 64,67 60,67 C55,67 51,63 52,57 C52,51 57,46 60,39 Z"
        fill={`url(#${uid}-inner)`}
      />
    </svg>
  );
}
