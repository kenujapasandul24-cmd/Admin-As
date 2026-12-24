import { useId } from 'react';
import type { DiamondTier } from '../config/storeConfig';

interface DiamondGraphicProps {
  tier: DiamondTier;
  className?: string;
}

interface GemProps {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  gradTop: string;
  gradLeft: string;
  gradRight: string;
  gradCenter: string;
  strokeColor: string;
}

function FacetedGem({
  x,
  y,
  scale = 1,
  rotate = 0,
  gradTop,
  gradLeft,
  gradRight,
  gradCenter,
  strokeColor,
}: GemProps) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Outer shadow facet */}
      <polygon
        points="-24,-6 -13,-21 13,-21 24,-6 0,24"
        fill="#05030a"
        fillOpacity="0.45"
        transform="translate(0, 3)"
      />
      {/* Top left crown facet */}
      <polygon points="-24,-6 -13,-21 -6,-6" fill={`url(#${gradTop})`} />
      {/* Top center table */}
      <polygon points="-13,-21 13,-21 6,-6 -6,-6" fill={`url(#${gradTop})`} />
      {/* Top right crown facet */}
      <polygon points="13,-21 24,-6 6,-6" fill={`url(#${gradRight})`} />
      {/* Lower left pavilion */}
      <polygon points="-24,-6 -6,-6 0,24" fill={`url(#${gradLeft})`} />
      {/* Lower center pavilion */}
      <polygon points="-6,-6 6,-6 0,24" fill={`url(#${gradCenter})`} />
      {/* Lower right pavilion */}
      <polygon points="6,-6 24,-6 0,24" fill={`url(#${gradRight})`} />
      {/* Subtle inner ridge highlights */}
      <polyline
        points="-24,-6 -6,-6 6,-6 24,-6"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.58"
        strokeWidth="0.9"
      />
      <line x1="-6" y1="-6" x2="0" y2="24" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="0.7" />
      <line x1="6" y1="-6" x2="0" y2="24" stroke="#0c0820" strokeOpacity="0.35" strokeWidth="0.7" />
      <line x1="-13" y1="-21" x2="-6" y2="-6" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.7" />
      <line x1="13" y1="-21" x2="6" y2="-6" stroke="#ffffff" strokeOpacity="0.32" strokeWidth="0.7" />
      {/* Crisp faceted outer contour */}
      <polygon
        points="-24,-6 -13,-21 13,-21 24,-6 0,24"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Specular gleam point */}
      <circle cx="-10" cy="-14" r="1.4" fill="#ffffff" fillOpacity="0.9" />
    </g>
  );
}

function SparkleStar({
  x,
  y,
  size = 5,
  color = '#ffffff',
  opacity = 0.85,
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
  opacity?: number;
}) {
  return (
    <path
      d={`M${x},${y - size} L${x + size * 0.28},${y - size * 0.28} L${x + size},${y} L${x + size * 0.28},${y + size * 0.28} L${x},${y + size} L${x - size * 0.28},${y + size * 0.28} L${x - size},${y} L${x - size * 0.28},${y - size * 0.28} Z`}
      fill={color}
      fillOpacity={opacity}
    />
  );
}

export function DiamondGraphic({ tier, className = 'w-24 h-20' }: DiamondGraphicProps) {
  const uid = useId().replace(/:/g, '');
  const isGoldTier = tier === 'stack' || tier === 'hoard' || tier === 'crown';
  const isPurpleTier = tier === 'pouch' || tier === 'vault';

  const gradTop = `${uid}-top`;
  const gradLeft = `${uid}-left`;
  const gradRight = `${uid}-right`;
  const gradCenter = `${uid}-center`;
  const aura = `${uid}-aura`;
  const goldRim = `${uid}-gold`;

  const strokeColor = isGoldTier ? '#fde68a' : isPurpleTier ? '#e9d5ff' : '#bae6fd';
  const auraColor = isGoldTier ? '#f5b82e' : isPurpleTier ? '#a855f7' : '#38bdf8';

  return (
    <svg
      viewBox="0 0 120 90"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={aura} cx="50%" cy="54%" r="46%">
          <stop offset="0%" stopColor={auraColor} stopOpacity="0.42" />
          <stop offset="60%" stopColor="#7c3aed" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#07060b" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={gradTop} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="45%" stopColor="#67e8f9" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>

        <linearGradient id={gradLeft} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>

        <linearGradient id={gradCenter} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="40%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#6d28d9" />
        </linearGradient>

        <linearGradient id={gradRight} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="45%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#3b0764" />
        </linearGradient>

        <linearGradient id={goldRim} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f5b82e" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>

      {/* Atmospheric glow behind diamonds */}
      <ellipse cx="60" cy="48" rx="50" ry="34" fill={`url(#${aura})`} />

      {/* Ground reflection ring for larger tiers */}
      {(tier === 'vault' || tier === 'hoard' || tier === 'crown') && (
        <ellipse
          cx="60"
          cy="73"
          rx={tier === 'crown' ? 42 : 34}
          ry="6"
          fill="none"
          stroke={`url(#${goldRim})`}
          strokeOpacity="0.48"
          strokeWidth="1.2"
        />
      )}

      {tier === 'single' && (
        <>
          <FacetedGem
            x={60}
            y={46}
            scale={1.15}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <SparkleStar x={35} y={24} size={4.5} color="#bae6fd" />
          <SparkleStar x={86} y={32} size={3.2} color="#e9d5ff" />
        </>
      )}

      {tier === 'twin' && (
        <>
          <FacetedGem
            x={46}
            y={49}
            scale={0.86}
            rotate={-12}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={73}
            y={43}
            scale={0.98}
            rotate={10}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <SparkleStar x={30} y={27} size={3.8} color="#7dd3fc" />
          <SparkleStar x={92} y={23} size={4.6} color="#e9d5ff" />
        </>
      )}

      {tier === 'trio' && (
        <>
          <FacetedGem
            x={36}
            y={52}
            scale={0.76}
            rotate={-16}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={84}
            y={52}
            scale={0.76}
            rotate={16}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={60}
            y={42}
            scale={1.06}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <SparkleStar x={60} y={13} size={4.5} color="#fde68a" />
          <SparkleStar x={96} y={30} size={3.5} color="#bae6fd" />
        </>
      )}

      {tier === 'pouch' && (
        <>
          <FacetedGem
            x={34}
            y={52}
            scale={0.72}
            rotate={-18}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={86}
            y={52}
            scale={0.72}
            rotate={18}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={49}
            y={34}
            scale={0.74}
            rotate={-8}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={66}
            y={46}
            scale={1.04}
            rotate={4}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <SparkleStar x={25} y={28} size={3.8} color="#d8b4fe" />
          <SparkleStar x={95} y={26} size={4.8} color="#fde68a" />
        </>
      )}

      {tier === 'stack' && (
        <>
          <FacetedGem
            x={32}
            y={54}
            scale={0.7}
            rotate={-20}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={88}
            y={54}
            scale={0.7}
            rotate={20}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={47}
            y={35}
            scale={0.74}
            rotate={-10}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={73}
            y={35}
            scale={0.74}
            rotate={10}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={60}
            y={50}
            scale={1.08}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor="#fde68a"
          />
          <SparkleStar x={60} y={13} size={5.2} color="#ffd166" />
          <SparkleStar x={26} y={29} size={3.6} color="#bae6fd" />
          <SparkleStar x={96} y={29} size={3.6} color="#e9d5ff" />
        </>
      )}

      {tier === 'vault' && (
        <>
          <path
            d="M28,64 L36,24 L84,24 L92,64 Z"
            fill="#1e1538"
            fillOpacity="0.45"
            stroke={`url(#${goldRim})`}
            strokeOpacity="0.38"
            strokeWidth="1"
          />
          <FacetedGem
            x={33}
            y={52}
            scale={0.68}
            rotate={-16}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={87}
            y={52}
            scale={0.68}
            rotate={16}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={46}
            y={33}
            scale={0.68}
            rotate={-6}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={74}
            y={33}
            scale={0.68}
            rotate={6}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={60}
            y={46}
            scale={1.12}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor="#fde68a"
          />
          <SparkleStar x={22} y={24} size={4} color="#c084fc" />
          <SparkleStar x={98} y={24} size={4.4} color="#ffd166" />
          <SparkleStar x={60} y={10} size={4.8} color="#ffffff" />
        </>
      )}

      {tier === 'hoard' && (
        <>
          <polygon
            points="60,8 96,26 96,60 60,74 24,60 24,26"
            fill="#19122e"
            fillOpacity="0.42"
            stroke={`url(#${goldRim})`}
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <FacetedGem
            x={31}
            y={51}
            scale={0.66}
            rotate={-20}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={89}
            y={51}
            scale={0.66}
            rotate={20}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={44}
            y={31}
            scale={0.68}
            rotate={-12}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={76}
            y={31}
            scale={0.68}
            rotate={12}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={60}
            y={25}
            scale={0.64}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor="#fef08a"
          />
          <FacetedGem
            x={60}
            y={49}
            scale={1.1}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor="#fde68a"
          />
          <SparkleStar x={18} y={32} size={4.2} color="#ffd166" />
          <SparkleStar x={102} y={30} size={4.2} color="#7dd3fc" />
        </>
      )}

      {tier === 'crown' && (
        <>
          {/* Subtle gold crest arch */}
          <path
            d="M36,24 L44,12 L60,20 L76,12 L84,24"
            fill="none"
            stroke={`url(#${goldRim})`}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="11" r="2" fill="#ffd166" />
          <circle cx="60" cy="18" r="2.2" fill="#fef08a" />
          <circle cx="76" cy="11" r="2" fill="#ffd166" />

          <FacetedGem
            x={26}
            y={54}
            scale={0.64}
            rotate={-22}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={94}
            y={54}
            scale={0.64}
            rotate={22}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={42}
            y={38}
            scale={0.72}
            rotate={-12}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={78}
            y={38}
            scale={0.72}
            rotate={12}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor={strokeColor}
          />
          <FacetedGem
            x={60}
            y={50}
            scale={1.2}
            gradTop={gradTop}
            gradLeft={gradLeft}
            gradRight={gradRight}
            gradCenter={gradCenter}
            strokeColor="#fde68a"
          />
          <SparkleStar x={18} y={28} size={4.8} color="#ffd166" />
          <SparkleStar x={102} y={28} size={4.8} color="#ffd166" />
          <SparkleStar x={60} y={7} size={4.6} color="#ffffff" />
        </>
      )}
    </svg>
  );
}
