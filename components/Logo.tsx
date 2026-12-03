interface LogoProps {
  size?: number;
  className?: string;
}

export default function Logo({ size = 160, className = "" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 240 290"
      width={size}
      height={Math.round(size * 290 / 240)}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="B'eldy D'andy Logo"
    >
      {/* Background fill */}
      <ellipse cx="120" cy="143" rx="110" ry="133" fill="#F5ECD7" />
      {/* Outer border */}
      <ellipse cx="120" cy="143" rx="110" ry="133" fill="none" stroke="#3D1C02" strokeWidth="3.5" />
      {/* Gold inner ring */}
      <ellipse cx="120" cy="143" rx="101" ry="124" fill="none" stroke="#C9A84C" strokeWidth="1.8" />
      {/* Thin accent ring */}
      <ellipse cx="120" cy="143" rx="96" ry="119" fill="none" stroke="#3D1C02" strokeWidth="0.6" />

      {/* Top ornament */}
      <line x1="80" y1="21" x2="104" y2="21" stroke="#C9A84C" strokeWidth="1.2" />
      <path d="M 120 10 L 124 19 L 120 28 L 116 19 Z" fill="#C9A84C" />
      <line x1="136" y1="21" x2="160" y2="21" stroke="#C9A84C" strokeWidth="1.2" />

      {/* ═══ Letter B ═══ */}
      {/* Left vertical stem */}
      <rect x="50" y="78" width="12" height="116" rx="2" fill="#3D1C02" />
      {/* Top horizontal bar */}
      <rect x="50" y="78" width="52" height="11" rx="2" fill="#3D1C02" />
      {/* Mid bar */}
      <rect x="50" y="133" width="44" height="10" rx="2" fill="#3D1C02" />
      {/* Bottom horizontal bar */}
      <rect x="50" y="183" width="55" height="11" rx="2" fill="#3D1C02" />
      {/* Upper bump curve */}
      <path
        d="M 102 83 Q 128 83 128 108 Q 128 135 94 137"
        fill="none"
        stroke="#3D1C02"
        strokeWidth="11"
        strokeLinecap="round"
      />
      {/* Lower bump curve */}
      <path
        d="M 94 137 Q 130 137 130 161 Q 130 185 105 187"
        fill="none"
        stroke="#3D1C02"
        strokeWidth="11"
        strokeLinecap="round"
      />

      {/* ═══ Letter D ═══ */}
      {/* Left vertical stem — slightly overlaps B's bumps for interlocking */}
      <rect x="128" y="78" width="12" height="116" rx="2" fill="#3D1C02" />
      {/* Top bar */}
      <rect x="128" y="78" width="48" height="11" rx="2" fill="#3D1C02" />
      {/* Bottom bar */}
      <rect x="128" y="183" width="48" height="11" rx="2" fill="#3D1C02" />
      {/* Right curve */}
      <path
        d="M 176 83 Q 208 83 208 143 Q 208 187 176 188"
        fill="none"
        stroke="#3D1C02"
        strokeWidth="11"
        strokeLinecap="round"
      />

      {/* Brand name */}
      <text
        x="120"
        y="248"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="11.5"
        fill="#3D1C02"
        letterSpacing="2.8"
        fontWeight="500"
      >
        B&apos;ELDY D&apos;ANDY
      </text>

      {/* Bottom decorative line with terminal dots */}
      <circle cx="62" cy="257" r="2.3" fill="#C9A84C" />
      <line x1="66" y1="257" x2="174" y2="257" stroke="#C9A84C" strokeWidth="1.3" />
      <circle cx="178" cy="257" r="2.3" fill="#C9A84C" />
    </svg>
  );
}
