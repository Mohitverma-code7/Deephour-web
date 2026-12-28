const BLOB_PATH =
  "M260 46 C342 44 424 92 438 178 C452 264 398 350 308 372 C220 394 118 366 82 288 C46 214 72 112 154 70 C190 52 226 48 260 46 Z";

const CONTOURS = [0.32, 0.5, 0.68, 0.86, 1.04, 1.22] as const;

/** Organic contour drawing: attention settling into a single, quiet shape. */
export function QuietFieldArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 420"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g fill="none" stroke="#829078">
        {CONTOURS.map((scale, index) => (
          <path
            key={scale}
            d={BLOB_PATH}
            strokeWidth={index === CONTOURS.length - 1 ? 0.8 : 1.1}
            strokeOpacity={0.85 - index * 0.11}
            transform={`translate(260 210) scale(${scale}) translate(-260 -210)`}
          />
        ))}
      </g>

      <g transform="translate(260 210) scale(0.2) translate(-260 -210)">
        <path d={BLOB_PATH} fill="#244b36" />
      </g>

      <g className="drift-slow" fill="none" stroke="#151714" strokeOpacity="0.35">
        <circle cx="428" cy="96" r="42" strokeDasharray="2 6" />
        <circle cx="428" cy="96" r="6" fill="#244b36" stroke="none" />
      </g>

      <g className="float-slow" fill="#829078">
        <circle cx="86" cy="330" r="5" />
      </g>

      <g stroke="#151714" strokeOpacity="0.35" strokeWidth="1">
        <path d="M34 44h18M43 35v18M486 376h18M495 367v18" />
      </g>
    </svg>
  );
}
