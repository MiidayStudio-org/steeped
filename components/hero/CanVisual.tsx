'use client';

import React, { useId } from 'react';
import { CoffeeFlavor } from '@/lib/coffeeData';

interface CanVisualProps {
  flavor: CoffeeFlavor;
  className?: string;
  tight?: boolean;
  noShadow?: boolean;
}

export default function CanVisual({
  flavor,
  className = '',
  tight = false,
  noShadow = false,
}: CanVisualProps) {
  const uid = useId().replace(/:/g, '');
  const words = flavor.name.split(' ');

  return (
    <svg
      viewBox={tight ? '26 18 128 242' : '0 0 180 280'}
      className={`select-none ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`${flavor.name} can`}
    >
      <defs>
        {/* Cylindrical metallic body shading */}
        <linearGradient id={`body-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.28" />
          <stop offset="22%" stopColor="#ffffff" stopOpacity="0.26" />
          <stop offset="44%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="74%" stopColor="#000000" stopOpacity="0.22" />
          <stop offset="90%" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
        </linearGradient>

        {/* Brushed aluminum rim gradient */}
        <linearGradient id={`alu-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8d9199" />
          <stop offset="25%" stopColor="#f2f4f7" />
          <stop offset="52%" stopColor="#b8bcc4" />
          <stop offset="82%" stopColor="#eceef2" />
          <stop offset="100%" stopColor="#7a7e86" />
        </linearGradient>

        {/* Soft drop shadow */}
        <filter id={`shadow-${uid}`} x="-20%" y="-10%" width="140%" height="130%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#000000" floodOpacity="0.45" />
        </filter>
      </defs>

      <g filter={noShadow ? undefined : `url(#shadow-${uid})`}>
        {/* Top Aluminum Neck & Rim */}
        <path
          d="M46 28 C46 22, 134 22, 134 28 L144 46 L36 46 Z"
          fill={`url(#alu-${uid})`}
        />
        <ellipse cx="90" cy="26" rx="44" ry="7" fill="#d8dce3" stroke="#9ea3ac" strokeWidth="1.5" />
        <ellipse cx="90" cy="25" rx="37" ry="4.5" fill="#afb4bd" />

        {/* Bottom Aluminum Taper */}
        <path
          d="M36 238 L144 238 L134 254 C134 260, 46 260, 46 254 Z"
          fill={`url(#alu-${uid})`}
        />

        {/* Can Main Colored Body */}
        <path
          d="M36 46 C36 42, 144 42, 144 46 L144 238 C144 242, 36 242, 36 238 Z"
          fill={flavor.canBodyHex}
        />
        {/* Cylindrical specular overlay */}
        <path
          d="M36 46 C36 42, 144 42, 144 46 L144 238 C144 242, 36 242, 36 238 Z"
          fill={`url(#body-${uid})`}
        />

        {/* Top-left flavor micro label */}
        <text
          x="46"
          y="70"
          fill={flavor.canTextHex}
          fontSize="10"
          fontFamily="Georgia, serif"
          opacity="0.92"
        >
          {words[0]}
        </text>
        {words[1] && (
          <text
            x="46"
            y="81"
            fill={flavor.canTextHex}
            fontSize="10"
            fontFamily="Georgia, serif"
            opacity="0.92"
          >
            {words[1]}
          </text>
        )}

        {/* Center Brand Wordmark */}
        <text
          x="90"
          y="124"
          textAnchor="middle"
          fill={flavor.canTextHex}
          fontSize="36"
          fontFamily="var(--font-instrument), Georgia, serif"
          letterSpacing="-0.8"
        >
          Steeped
        </text>

        {/* Creamy Yellow Starburst Circle */}
        <g transform="translate(61, 172)">
          <circle cx="0" cy="0" r="21" fill={flavor.canStarBg} />
          <path
            transform="scale(0.88)"
            d="M0 -20 L3.5 -6 L14 -14 L6 -3.5 L20 0 L6 3.5 L14 14 L3.5 6 L0 20 L-3.5 6 L-14 14 L-6 3.5 L-20 0 L-6 -3.5 L-14 -14 L-3.5 -6 Z"
            fill={flavor.canBodyHex}
          />
        </g>

        {/* Performance Cold Brew right-side label (safely inside x=144 edge) */}
        <text
          x="88"
          y="155"
          fill={flavor.canTextHex}
          fontSize="5.8"
          fontWeight="600"
          fontFamily="sans-serif"
          letterSpacing="0.2"
        >
          PERFORMANCE
        </text>
        <text
          x="88"
          y="163"
          fill={flavor.canTextHex}
          fontSize="5.8"
          fontWeight="600"
          fontFamily="sans-serif"
          letterSpacing="0.2"
        >
          COLD BREW
        </text>

        <text
          x="88"
          y="182"
          fill={flavor.canTextHex}
          fontSize="4.6"
          fontFamily="sans-serif"
          opacity="0.82"
        >
          Single origin fuel
        </text>
        <text
          x="88"
          y="189"
          fill={flavor.canTextHex}
          fontSize="4.6"
          fontFamily="sans-serif"
          opacity="0.82"
        >
          with Citicoline.
        </text>

        {/* Bottom Can Text */}
        <text
          x="90"
          y="228"
          textAnchor="middle"
          fill={flavor.canTextHex}
          fontSize="6"
          fontFamily="sans-serif"
          letterSpacing="0.5"
          opacity="0.85"
        >
          REAL COFFEE DRINK • 355 ML
        </text>
      </g>
    </svg>
  );
}
