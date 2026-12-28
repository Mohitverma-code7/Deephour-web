const TICKS = Array.from({ length: 60 }, (_, index) => index);

function polar(radius: number, degrees: number) {
  const angle = ((degrees - 90) * Math.PI) / 180;
  return { x: 300 + radius * Math.cos(angle), y: 300 + radius * Math.sin(angle) };
}

/** Original abstract centrepiece: an open dial, orbital rings and a quiet crescent of light. */
export function HeroOrbit({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 600"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <radialGradient id="hero-disc-fill" cx="36%" cy="30%" r="82%">
          <stop offset="0%" stopColor="#3b6a4d" />
          <stop offset="60%" stopColor="#244b36" />
          <stop offset="100%" stopColor="#17301f" />
        </radialGradient>
        <clipPath id="hero-disc-clip">
          <circle cx="300" cy="300" r="112" />
        </clipPath>
      </defs>

      {/* outer frame */}
      <circle cx="300" cy="300" r="290" fill="none" stroke="#151714" strokeOpacity="0.1" />
      <circle
        cx="300"
        cy="300"
        r="290"
        fill="none"
        stroke="#151714"
        strokeOpacity="0.18"
        strokeDasharray="1 14"
        strokeLinecap="round"
      />

      {/* tilted orbits */}
      <g fill="none" stroke="#151714">
        <ellipse
          cx="300"
          cy="300"
          rx="288"
          ry="112"
          strokeOpacity="0.26"
          transform="rotate(-28 300 300)"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="288"
          ry="112"
          strokeOpacity="0.14"
          transform="rotate(32 300 300)"
        />
      </g>

      {/* dial ticks */}
      <g stroke="#151714" strokeOpacity="0.36" strokeLinecap="round">
        {TICKS.map((tick) => {
          const major = tick % 5 === 0;
          const from = polar(major ? 252 : 262, tick * 6);
          const to = polar(274, tick * 6);
          return (
            <line
              key={tick}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              strokeWidth={major ? 1.4 : 0.8}
            />
          );
        })}
      </g>

      {/* rotating outer ring */}
      <g className="orbit-spin">
        <circle cx="300" cy="300" r="228" fill="none" stroke="#244b36" strokeWidth="1.2" />
        <circle
          cx="300"
          cy="300"
          r="206"
          fill="none"
          stroke="#829078"
          strokeWidth="1.2"
          strokeDasharray="2 12"
          strokeLinecap="round"
        />
        <circle cx="300" cy="72" r="17" fill="none" stroke="#244b36" strokeOpacity="0.28" />
        <circle cx="300" cy="72" r="8" fill="#244b36" />
      </g>

      {/* counter-rotating ring */}
      <g className="orbit-spin-reverse">
        <circle
          cx="300"
          cy="300"
          r="178"
          fill="none"
          stroke="#151714"
          strokeOpacity="0.3"
          strokeWidth="1"
          strokeDasharray="64 24"
        />
        <circle cx="300" cy="122" r="4.5" fill="#829078" />
        <circle cx="478" cy="300" r="2.5" fill="#151714" fillOpacity="0.5" />
      </g>

      {/* centre disc */}
      <g clipPath="url(#hero-disc-clip)">
        <circle cx="300" cy="300" r="112" fill="url(#hero-disc-fill)" />
        <circle
          cx="300"
          cy="300"
          r="86"
          fill="none"
          stroke="#f6f5f0"
          strokeOpacity="0.42"
          strokeWidth="1"
          strokeDasharray="1 7"
        />
        <circle
          cx="300"
          cy="300"
          r="54"
          fill="none"
          stroke="#f6f5f0"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <line
          x1="300"
          y1="150"
          x2="300"
          y2="300"
          stroke="#f6f5f0"
          strokeOpacity="0.85"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="300" cy="228" r="16" fill="none" stroke="#f6f5f0" strokeOpacity="0.6" />
        <circle cx="300" cy="300" r="7" fill="#f6f5f0" />
      </g>
      <circle cx="300" cy="300" r="130" fill="none" stroke="#151714" strokeOpacity="0.16" />

      {/* registration marks */}
      <g stroke="#151714" strokeOpacity="0.4" strokeWidth="1">
        <path d="M18 40h22M40 18v22M582 40h-22M560 18v22" />
        <path d="M18 560h22M40 582v-22M582 560h-22M560 582v-22" />
      </g>
    </svg>
  );
}
