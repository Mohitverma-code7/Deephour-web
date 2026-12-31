const FOCUS_RAYS = Array.from({ length: 40 }, (_, index) => index);

function roundCoord(value: number) {
  return Math.round(value * 1000) / 1000;
}

function ringPoint(radius: number, degrees: number, centre = 210) {
  const angle = ((degrees - 90) * Math.PI) / 180;
  return {
    x: roundCoord(centre + radius * Math.cos(angle)),
    y: roundCoord(centre + radius * Math.sin(angle)),
  };
}

/** Organization — layered geometric forms. */
export function OrganizationArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 420" aria-hidden="true" focusable="false" className={className}>
      <g opacity="0.5" stroke="#151714" strokeWidth="1">
        <path d="M40 60h30M55 45v30M490 330h30M505 315v30" />
      </g>

      <rect
        x="318"
        y="52"
        width="128"
        height="128"
        rx="64"
        fill="none"
        stroke="#151714"
        strokeOpacity="0.22"
        className="spin-slower"
      />

      <g transform="rotate(-8 280 160)">
        <rect x="160" y="66" width="260" height="180" rx="16" fill="#244b36" />
      </g>
      <g transform="rotate(-3 280 210)">
        <rect x="124" y="112" width="300" height="196" rx="16" fill="#829078" />
      </g>
      <g>
        <rect
          x="88"
          y="164"
          width="332"
          height="190"
          rx="14"
          fill="#f6f5f0"
          stroke="#151714"
          strokeOpacity="0.3"
        />
        <rect
          x="112"
          y="188"
          width="96"
          height="96"
          rx="30"
          fill="none"
          stroke="#244b36"
          strokeOpacity="0.55"
        />
        <circle cx="160" cy="236" r="14" fill="#244b36" />
        <path
          d="M356 196c22 10 34 34 34 58s-12 48-34 58"
          fill="none"
          stroke="#151714"
          strokeOpacity="0.4"
          strokeLinecap="round"
        />
        <circle cx="390" cy="240" r="5" fill="#829078" />
      </g>
    </svg>
  );
}

/** Focus — concentric circles and radial patterns. */
export function FocusArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 420" aria-hidden="true" focusable="false" className={className}>
      <g className="orbit-spin-slow" stroke="#151714" strokeOpacity="0.35" strokeLinecap="round">
        {FOCUS_RAYS.map((ray) => {
          const major = ray % 5 === 0;
          const from = ringPoint(major ? 166 : 176, ray * 9);
          const to = ringPoint(190, ray * 9);
          return (
            <line
              key={ray}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              strokeWidth={major ? 1.4 : 0.8}
            />
          );
        })}
      </g>

      <g className="spin-slower" fill="none">
        <circle
          cx="210"
          cy="210"
          r="152"
          stroke="#829078"
          strokeDasharray="3 10"
          strokeLinecap="round"
        />
      </g>

      <g fill="none">
        <circle cx="210" cy="210" r="140" stroke="#151714" strokeOpacity="0.14" />
        <circle cx="210" cy="210" r="118" stroke="#244b36" strokeOpacity="0.4" />
        <circle cx="210" cy="210" r="94" stroke="#151714" strokeOpacity="0.22" />
        <circle cx="210" cy="210" r="72" stroke="#829078" strokeWidth="1.4" />
      </g>

      <circle cx="210" cy="210" r="48" fill="#244b36" />
      <circle cx="210" cy="210" r="22" fill="none" stroke="#f6f5f0" strokeOpacity="0.6" />
      <circle cx="210" cy="210" r="7" fill="#f6f5f0" />

      <g fill="#244b36">
        <circle cx="210" cy="58" r="6" />
        <circle cx="356" cy="210" r="4" fill="#829078" />
        <circle cx="96" cy="318" r="4.5" fill="#829078" />
      </g>
    </svg>
  );
}

/** Progress — evolving organic shapes along a rising path. */
export function ProgressArt({ className }: { className?: string }) {
  const stages = [
    { x: 62, y: 300, r: 12, fill: "#829078", opacity: 0.6 },
    { x: 136, y: 276, r: 22, fill: "none", stroke: "#244b36" },
    { x: 214, y: 224, r: 36, fill: "#ecebe4", stroke: "#244b36" },
    { x: 300, y: 152, r: 54, fill: "#829078" },
    { x: 392, y: 84, r: 70, fill: "#244b36" },
  ];

  return (
    <svg viewBox="0 0 470 380" aria-hidden="true" focusable="false" className={className}>
      <path
        d="M30 330 C 140 330 200 170 442 46"
        fill="none"
        stroke="#151714"
        strokeOpacity="0.35"
        strokeDasharray="2 9"
        strokeLinecap="round"
      />

      <path
        d="M18 352 C 140 352 250 250 452 210"
        fill="none"
        stroke="#829078"
        strokeOpacity="0.45"
      />

      {stages.map((stage) => (
        <circle
          key={`${stage.x}-${stage.y}`}
          cx={stage.x}
          cy={stage.y}
          r={stage.r}
          fill={stage.fill}
          fillOpacity={stage.opacity ?? 1}
          stroke={stage.stroke ?? "none"}
          strokeWidth="1.2"
        />
      ))}

      <g className="float-slow" fill="none" stroke="#244b36" strokeOpacity="0.5">
        <ellipse cx="392" cy="84" rx="96" ry="26" transform="rotate(-32 392 84)" />
      </g>

      <g fill="none" stroke="#f6f5f0" strokeOpacity="0.55">
        <circle cx="392" cy="84" r="34" />
        <circle cx="392" cy="84" r="6" fill="#f6f5f0" stroke="none" />
      </g>

      <g stroke="#151714" strokeOpacity="0.35" strokeWidth="1">
        <path d="M34 52h18M43 43v18M428 336h18M437 327v18" />
      </g>
    </svg>
  );
}

/** Intentional living — flowing lines and a balanced composition. */
export function IntentionalArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 380" aria-hidden="true" focusable="false" className={className}>
      <g fill="none" stroke="#244b36" strokeLinecap="round">
        <path
          d="M-10 110 C 110 40 200 176 330 104 C 410 60 460 96 530 60"
          strokeOpacity="0.55"
          strokeWidth="1.4"
        />
        <path
          d="M-10 160 C 110 90 200 226 330 154 C 410 110 460 146 530 110"
          strokeOpacity="0.35"
        />
        <path
          d="M-10 260 C 110 190 200 326 330 254 C 410 210 460 246 530 210"
          stroke="#829078"
          strokeOpacity="0.6"
        />
        <path
          d="M-10 312 C 110 242 200 378 330 306 C 410 262 460 298 530 262"
          stroke="#829078"
          strokeOpacity="0.35"
        />
      </g>

      {/* balance composition */}
      <g>
        <path d="M160 248 H402" stroke="#151714" strokeOpacity="0.45" strokeLinecap="round" />
        <path d="M281 248 L 301 300 H 261 Z" fill="#151714" fillOpacity="0.85" />
        <line
          x1="160"
          y1="248"
          x2="160"
          y2="196"
          stroke="#151714"
          strokeOpacity="0.3"
        />
        <line
          x1="402"
          y1="248"
          x2="402"
          y2="196"
          stroke="#151714"
          strokeOpacity="0.3"
        />
        <circle cx="160" cy="190" r="34" fill="#244b36" />
        <circle cx="160" cy="190" r="50" fill="none" stroke="#244b36" strokeOpacity="0.35" />
        <circle cx="402" cy="190" r="34" fill="#829078" />
        <circle cx="402" cy="190" r="50" fill="none" stroke="#829078" strokeOpacity="0.5" />
        <circle cx="281" cy="112" r="44" fill="none" stroke="#151714" strokeOpacity="0.22" />
        <circle cx="281" cy="112" r="6" fill="#244b36" />
      </g>
    </svg>
  );
}

/** Closing geometric mark: a compass of arcs and a solid core. */
export function ClosingArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 420" aria-hidden="true" focusable="false" className={className}>
      <circle cx="210" cy="210" r="200" fill="none" stroke="#151714" strokeOpacity="0.14" />
      <circle
        cx="210"
        cy="210"
        r="176"
        fill="none"
        stroke="#244b36"
        strokeOpacity="0.5"
        strokeDasharray="1 9"
        strokeLinecap="round"
      />

      <g className="spin-view">
        <path
          d="M210 34 A176 176 0 0 1 386 210"
          fill="none"
          stroke="#244b36"
          strokeWidth="1.6"
        />
        <circle cx="210" cy="34" r="8" fill="#244b36" />
      </g>

      <g className="spin-view-reverse">
        <path
          d="M210 92 A118 118 0 0 1 328 210"
          fill="none"
          stroke="#829078"
          strokeWidth="1.4"
        />
        <circle cx="328" cy="210" r="5" fill="#829078" />
      </g>

      <circle cx="210" cy="210" r="108" fill="#244b36" />
      <circle cx="210" cy="210" r="84" fill="none" stroke="#f6f5f0" strokeOpacity="0.35" />
      <path
        d="M210 154 L 221 199 L 266 210 L 221 221 L 210 266 L 199 221 L 154 210 L 199 199 Z"
        fill="#f4efe2"
      />
      <circle cx="210" cy="210" r="6" fill="#244b36" />
    </svg>
  );
}
