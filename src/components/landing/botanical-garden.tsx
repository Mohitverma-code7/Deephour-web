"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  useMascotBus,
  useMascotReducedMotion,
} from "@/components/landing/mascots/mascot-provider";

/* ------------------------------------------------------------------ */
/* Palette                                                             */
/* ------------------------------------------------------------------ */

const P = {
  forest: "#254D3A",
  forestDeep: "#1C3A2C",
  sage: "#91A58A",
  mint: "#B5CEB2",
  olive: "#A6B18B",
  cream: "#F2E6BD",
  peach: "#D69A79",
  pink: "#DDA8AC",
  mustard: "#D8B875",
} as const;

const OUTLINE = P.forest;
/** Exact marquee green, so the ground behind the flowers blends into the strip. */
const MARQUEE = "#244b36";

/**
 * Trig results can differ in the last bit between Node and browsers, which
 * breaks hydration when rendered as SVG attributes. Round them to 3 decimals.
 */
function roundCoord(value: number): number {
  return Math.round(value * 1000) / 1000;
}

function pointOnCircle(angleDegrees: number, radius: number): { x: number; y: number } {
  const radians = (angleDegrees * Math.PI) / 180;
  return {
    x: roundCoord(Math.cos(radians) * radius),
    y: roundCoord(Math.sin(radians) * radius),
  };
}

/* ------------------------------------------------------------------ */
/* Shared helpers                                                      */
/* ------------------------------------------------------------------ */

interface PutProps {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  flip?: boolean;
  anim?: string;
  duration?: string;
  delay?: string;
  /** Flowers lean a little toward the pointer on hover. */
  lean?: boolean;
  children: ReactNode;
}

function Put({
  x,
  y,
  scale = 1,
  rotate = 0,
  flip = false,
  anim,
  duration,
  delay,
  lean = false,
  children,
}: PutProps) {
  const content = anim ? (
    <g className={anim} style={{ animationDuration: duration, animationDelay: delay }}>
      {children}
    </g>
  ) : (
    children
  );
  const placed = (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -scale : scale} ${scale})`}>
      {content}
    </g>
  );
  if (!lean) return placed;
  return (
    <g data-garden-lean="" data-gx={x} data-gy={y}>
      {placed}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Foliage                                                             */
/* ------------------------------------------------------------------ */

const LEAF_PATHS = [
  "M0 4 C -30 -18 -42 -60 -6 -96 C 14 -64 20 -26 0 4 Z",
  "M0 4 C -36 -8 -52 -44 -34 -80 C -8 -72 10 -34 0 4 Z",
  "M0 4 C -16 -14 -34 -30 -38 -58 C -38 -76 -22 -90 -2 -96 C 18 -88 30 -68 26 -48 C 22 -28 10 -12 0 4 Z",
] as const;

const LEAF_VEINS = [
  "M0 0 C -3 -28 -2 -58 -7 -86",
  "M0 2 C -10 -18 -22 -42 -30 -68",
  "M0 0 C 2 -26 6 -52 -2 -88",
] as const;

function BroadLeaf({ fill, variant = 0 }: { fill: string; variant?: 0 | 1 | 2 }) {
  return (
    <g>
      <path d={LEAF_PATHS[variant]} fill={fill} stroke={OUTLINE} strokeWidth={2.4} strokeLinejoin="round" />
      <path
        d={LEAF_VEINS[variant]}
        fill="none"
        stroke={OUTLINE}
        strokeOpacity={0.38}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </g>
  );
}

function RoundLeaf({ fill }: { fill: string }) {
  return (
    <g>
      <path
        d="M0 4 C -24 -4 -30 -34 -8 -50 C 14 -60 32 -38 26 -16 C 22 -2 10 6 0 4 Z"
        fill={fill}
        stroke={OUTLINE}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <path
        d="M0 2 C -2 -14 -4 -30 -10 -44"
        fill="none"
        stroke={OUTLINE}
        strokeOpacity={0.32}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </g>
  );
}

function ThreeLeaf({ fill }: { fill: string }) {
  return (
    <g>
      {[-42, 0, 42].map((angle) => (
        <path
          key={angle}
          d="M0 0 C -15 -14 -18 -38 -2 -54 C 12 -42 16 -18 0 0 Z"
          transform={`rotate(${angle})`}
          fill={fill}
          stroke={OUTLINE}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
      ))}
      <circle cx={0} cy={0} r={4} fill={fill} stroke={OUTLINE} strokeWidth={2} />
    </g>
  );
}

function FernFrond({ fill }: { fill: string }) {
  return (
    <g>
      <path
        d="M0 4 C -14 -10 -36 -14 -50 -30 C -38 -34 -34 -38 -30 -48 C -40 -46 -46 -52 -50 -62 C -34 -62 -20 -58 -10 -48 C -14 -62 -12 -74 -6 -86 C 6 -72 16 -52 18 -32 C 26 -40 36 -42 46 -42 C 40 -30 30 -18 16 -12 C 8 -8 4 -2 0 4 Z"
        fill={fill}
        stroke={OUTLINE}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <path
        d="M0 0 C -4 -24 -8 -48 -6 -80"
        fill="none"
        stroke={OUTLINE}
        strokeOpacity={0.35}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </g>
  );
}

function LobedLeaf({ fill }: { fill: string }) {
  return (
    <g>
      <path
        d="M0 6 C -16 0 -34 -6 -44 -20 C -50 -32 -42 -44 -30 -46 C -40 -58 -38 -76 -24 -86 C -12 -94 2 -90 10 -80 C 22 -86 38 -80 44 -68 C 50 -56 44 -44 34 -40 C 40 -28 36 -12 24 -6 C 16 -2 8 -1 0 6 Z"
        fill={fill}
        stroke={OUTLINE}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <path
        d="M0 2 C 0 -22 2 -48 8 -78"
        fill="none"
        stroke={OUTLINE}
        strokeOpacity={0.38}
        strokeWidth={1.9}
        strokeLinecap="round"
      />
      <path
        d="M2 -28 C -9 -36 -20 -42 -31 -44 M3 -32 C 14 -40 25 -46 36 -48 M1 -50 C -8 -60 -15 -67 -22 -75 M2 -54 C 12 -63 22 -69 30 -74"
        fill="none"
        stroke={OUTLINE}
        strokeOpacity={0.28}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </g>
  );
}

function EucalyptusSprig({ fill }: { fill: string }) {
  return (
    <g>
      <path d="M0 6 C -2 -14 -10 -34 -26 -54" fill="none" stroke={OUTLINE} strokeWidth={2.2} strokeLinecap="round" />
      <ellipse cx={-7} cy={-8} rx={11} ry={14} transform="rotate(-48 -7 -8)" fill={fill} stroke={OUTLINE} strokeWidth={2} />
      <ellipse cx={-15} cy={-25} rx={10} ry={13} transform="rotate(-68 -15 -25)" fill={fill} stroke={OUTLINE} strokeWidth={2} />
      <ellipse cx={-11} cy={-38} rx={9} ry={12} transform="rotate(8 -11 -38)" fill={fill} stroke={OUTLINE} strokeWidth={2} />
      <ellipse cx={-25} cy={-45} rx={9} ry={12} transform="rotate(-58 -25 -45)" fill={fill} stroke={OUTLINE} strokeWidth={2} />
      <ellipse cx={-31} cy={-58} rx={8} ry={11} transform="rotate(-12 -31 -58)" fill={fill} stroke={OUTLINE} strokeWidth={2} />
    </g>
  );
}

function Berries({ berry, leaf }: { berry: string; leaf: string }) {
  return (
    <g>
      <path d="M0 4 C -12 -2 -16 -18 -6 -28 C 4 -22 8 -8 0 4 Z" fill={leaf} stroke={OUTLINE} strokeWidth={2} strokeLinejoin="round" />
      <path d="M0 4 C 12 -2 18 -14 14 -26 C 2 -20 -2 -8 0 4 Z" fill={leaf} stroke={OUTLINE} strokeWidth={2} strokeLinejoin="round" />
      <circle cx={-9} cy={-14} r={7} fill={berry} stroke={OUTLINE} strokeWidth={1.9} />
      <circle cx={3} cy={-22} r={7.5} fill={berry} stroke={OUTLINE} strokeWidth={1.9} />
      <circle cx={10} cy={-9} r={6.5} fill={berry} stroke={OUTLINE} strokeWidth={1.9} />
      <circle cx={-3} cy={-4} r={6} fill={berry} stroke={OUTLINE} strokeWidth={1.9} />
      <circle cx={1} cy={-24} r={2} fill={P.cream} fillOpacity={0.55} />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Flowers — twelve distinct silhouettes                               */
/* ------------------------------------------------------------------ */

function Rose({ outer, inner, center }: { outer: string; inner: string; center: string }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={`o${angle}`}
          cx={0}
          cy={-27}
          rx={20}
          ry={27}
          transform={`rotate(${angle})`}
          fill={outer}
          stroke={OUTLINE}
          strokeWidth={2.4}
        />
      ))}
      {[36, 108, 180, 252, 324].map((angle) => (
        <ellipse
          key={`i${angle}`}
          cx={0}
          cy={-17}
          rx={14}
          ry={19}
          transform={`rotate(${angle})`}
          fill={inner}
          stroke={OUTLINE}
          strokeWidth={2.2}
        />
      ))}
      <circle cx={0} cy={0} r={17} fill={center} stroke={OUTLINE} strokeWidth={2.4} />
      <path
        d="M-9 4 C -12 -6 -4 -12 4 -11 C 12 -10 15 0 10 7 C 5 13 -5 12 -8 5 C -5 1 2 2 3 -3 C 3 -6 -2 -6 -3 -2"
        fill="none"
        stroke={OUTLINE}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
    </g>
  );
}

function Daisy({ petal, center }: { petal: string; center: string }) {
  return (
    <g>
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse
          key={i}
          cx={0}
          cy={-30}
          rx={9.5}
          ry={27}
          transform={`rotate(${i * 30})`}
          fill={petal}
          stroke={OUTLINE}
          strokeWidth={2.2}
        />
      ))}
      <circle cx={0} cy={0} r={17} fill={center} stroke={OUTLINE} strokeWidth={2.4} />
      {[0, 60, 120, 180, 240, 300].map((angle) => {
        const point = pointOnCircle(angle, 8);
        return (
          <circle
            key={angle}
            cx={point.x}
            cy={point.y}
            r={1.9}
            fill={OUTLINE}
          />
        );
      })}
    </g>
  );
}

function Sunflower({
  petal,
  inner,
  center,
}: {
  petal: string;
  inner: string;
  center: string;
}) {
  return (
    <g>
      {Array.from({ length: 18 }, (_, i) => (
        <ellipse
          key={`o${i}`}
          cx={0}
          cy={-28}
          rx={7}
          ry={22}
          transform={`rotate(${i * 20})`}
          fill={petal}
          stroke={OUTLINE}
          strokeWidth={2}
        />
      ))}
      {Array.from({ length: 18 }, (_, i) => (
        <ellipse
          key={`i${i}`}
          cx={0}
          cy={-20}
          rx={5.4}
          ry={14}
          transform={`rotate(${i * 20 + 10})`}
          fill={inner}
          stroke={OUTLINE}
          strokeWidth={1.8}
        />
      ))}
      <circle cx={0} cy={0} r={16} fill={center} stroke={OUTLINE} strokeWidth={2.4} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const point = pointOnCircle(angle, 9);
        return (
          <circle
            key={angle}
            cx={point.x}
            cy={point.y}
            r={2}
            fill={P.cream}
          />
        );
      })}
      <circle cx={0} cy={0} r={3.4} fill={P.cream} />
    </g>
  );
}

function Penta({ petal, center }: { petal: string; center: string }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx={0}
          cy={-19}
          rx={16}
          ry={23}
          transform={`rotate(${angle})`}
          fill={petal}
          stroke={OUTLINE}
          strokeWidth={2.4}
        />
      ))}
      <circle cx={0} cy={0} r={10} fill={center} stroke={OUTLINE} strokeWidth={2.2} />
      <circle cx={0} cy={0} r={3.4} fill={P.cream} fillOpacity={0.6} />
    </g>
  );
}

function Anemone({
  petal,
  inner,
  center,
}: {
  petal: string;
  inner: string;
  center: string;
}) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx={0}
          cy={-22}
          rx={22}
          ry={27}
          transform={`rotate(${angle})`}
          fill={petal}
          stroke={OUTLINE}
          strokeWidth={2.4}
        />
      ))}
      {[36, 108, 180, 252, 324].map((angle) => (
        <ellipse
          key={`i${angle}`}
          cx={0}
          cy={-14}
          rx={15}
          ry={18}
          transform={`rotate(${angle})`}
          fill={inner}
          stroke={OUTLINE}
          strokeWidth={2}
        />
      ))}
      <circle cx={0} cy={0} r={11} fill={center} stroke={OUTLINE} strokeWidth={2.2} />
      {[0, 60, 120, 180, 240, 300].map((angle) => {
        const point = pointOnCircle(angle, 16);
        return (
          <circle
            key={`s${angle}`}
            cx={point.x}
            cy={point.y}
            r={2}
            fill={P.cream}
          />
        );
      })}
    </g>
  );
}

function Wildflower({ petal, center }: { petal: string; center: string }) {
  const petals = [
    { angle: 0, rx: 11, ry: 25 },
    { angle: 56, rx: 12.5, ry: 21 },
    { angle: 116, rx: 10.5, ry: 24 },
    { angle: 180, rx: 12, ry: 22 },
    { angle: 240, rx: 11, ry: 26 },
    { angle: 300, rx: 12, ry: 21 },
  ];
  return (
    <g>
      {petals.map((petalShape) => (
        <ellipse
          key={petalShape.angle}
          cx={0}
          cy={-petalShape.ry + 4}
          rx={petalShape.rx}
          ry={petalShape.ry}
          transform={`rotate(${petalShape.angle})`}
          fill={petal}
          stroke={OUTLINE}
          strokeWidth={2.2}
        />
      ))}
      <circle cx={0} cy={0} r={9} fill={center} stroke={OUTLINE} strokeWidth={2.2} />
      <circle cx={-2} cy={-2} r={2} fill={P.cream} fillOpacity={0.65} />
    </g>
  );
}

function Cosmos({ petal, center }: { petal: string; center: string }) {
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          d="M0 -7 C -13 -12 -18 -28 -9 -38 L 0 -32 L 9 -38 C 18 -28 13 -12 0 -7 Z"
          transform={`rotate(${i * 45})`}
          fill={petal}
          stroke={OUTLINE}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
      ))}
      <circle cx={0} cy={0} r={10} fill={center} stroke={OUTLINE} strokeWidth={2.2} />
      {[0, 90, 180, 270].map((angle) => {
        const point = pointOnCircle(angle, 5);
        return (
          <circle
            key={angle}
            cx={point.x}
            cy={point.y}
            r={1.7}
            fill={OUTLINE}
          />
        );
      })}
    </g>
  );
}

function TulipCup({ petal, inner }: { petal: string; inner: string }) {
  return (
    <g>
      <path
        d="M-22 8 C -30 -10 -24 -32 -8 -42 C -2 -34 2 -34 8 -42 C 24 -32 30 -10 22 8 C 12 16 -12 16 -22 8 Z"
        fill={petal}
        stroke={OUTLINE}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <path
        d="M-8 -42 C -15 -26 -14 -2 -2 12 C 10 -2 11 -26 8 -42 C 2 -34 -2 -34 -8 -42 Z"
        fill={inner}
        stroke={OUTLINE}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </g>
  );
}

function Pom({
  petal,
  alternate,
  center,
}: {
  petal: string;
  alternate: string;
  center: string;
}) {
  const ring = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <g>
      {ring.map((angle, i) => {
        const point = pointOnCircle(angle, 16);
        return (
          <circle
            key={angle}
            cx={point.x}
            cy={point.y}
            r={10.5}
            fill={i % 2 === 0 ? petal : alternate}
            stroke={OUTLINE}
            strokeWidth={2}
          />
        );
      })}
      <circle cx={0} cy={0} r={13} fill={petal} stroke={OUTLINE} strokeWidth={2.2} />
      <circle cx={0} cy={0} r={5} fill={center} stroke={OUTLINE} strokeWidth={2} />
    </g>
  );
}

function Scallop({ petal, center }: { petal: string; center: string }) {
  const ring = Array.from({ length: 7 }, (_, i) => i * (360 / 7));
  return (
    <g>
      {ring.map((angle) => (
        <circle
          key={angle}
          cx={0}
          cy={-18}
          r={11}
          transform={`rotate(${angle})`}
          fill={petal}
          stroke={OUTLINE}
          strokeWidth={2.2}
        />
      ))}
      <circle cx={0} cy={0} r={10} fill={center} stroke={OUTLINE} strokeWidth={2.2} />
      <circle cx={-2} cy={-2} r={2} fill={P.cream} fillOpacity={0.6} />
    </g>
  );
}

function StarBlossom({ petal, center }: { petal: string; center: string }) {
  return (
    <g>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path
          key={angle}
          d="M0 0 C -8 -5 -9 -19 0 -27 C 9 -19 8 -5 0 0 Z"
          transform={`rotate(${angle})`}
          fill={petal}
          stroke={OUTLINE}
          strokeWidth={2.1}
          strokeLinejoin="round"
        />
      ))}
      <circle cx={0} cy={0} r={6} fill={center} stroke={OUTLINE} strokeWidth={2} />
    </g>
  );
}

function LittleBlossom({ petal, center }: { petal: string; center: string }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((angle) => (
        <circle
          key={angle}
          cx={0}
          cy={-11}
          r={8.2}
          transform={`rotate(${angle})`}
          fill={petal}
          stroke={OUTLINE}
          strokeWidth={2}
        />
      ))}
      <circle cx={0} cy={0} r={6.4} fill={center} stroke={OUTLINE} strokeWidth={2} />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Manual placement tables                                             */
/* ------------------------------------------------------------------ */

interface Spot {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  anim?: string;
  duration?: string;
  delay?: string;
}

interface LeafSpot extends Spot {
  fill: string;
  variant?: 0 | 1 | 2;
}

const BACK_LOBE_LEAVES: LeafSpot[] = [
  { x: 70, y: 260, rotate: -24, scale: 1.0, fill: P.forest },
  { x: 250, y: 260, rotate: 12, scale: 0.92, fill: P.olive },
  { x: 430, y: 260, rotate: -12, scale: 0.95, fill: P.sage },
  { x: 590, y: 260, rotate: 16, scale: 0.9, fill: P.forest },
  { x: 760, y: 260, rotate: -8, scale: 1.0, fill: P.olive },
  { x: 930, y: 260, rotate: 18, scale: 0.95, fill: P.forest },
  { x: 1100, y: 260, rotate: -16, scale: 0.98, fill: P.sage },
  { x: 1270, y: 260, rotate: 10, scale: 0.95, fill: P.forest },
  { x: 1430, y: 260, rotate: -18, scale: 1.0, fill: P.olive },
  { x: 1570, y: 260, rotate: 16, scale: 0.95, fill: P.forest },
];

const BACK_BROAD_LEAVES: LeafSpot[] = [
  { x: 24, y: 258, rotate: -38, scale: 0.95, fill: P.forest, variant: 0 },
  { x: 122, y: 258, rotate: 14, scale: 1.0, fill: P.olive, variant: 2 },
  { x: 214, y: 258, rotate: -16, scale: 0.92, fill: P.sage, variant: 1 },
  { x: 300, y: 258, rotate: 30, scale: 0.98, fill: P.forest, variant: 0 },
  { x: 382, y: 258, rotate: -10, scale: 0.95, fill: P.mint, variant: 2 },
  { x: 458, y: 258, rotate: -32, scale: 1.0, fill: P.olive, variant: 1 },
  { x: 540, y: 258, rotate: 18, scale: 0.95, fill: P.forest, variant: 0 },
  { x: 620, y: 258, rotate: -14, scale: 1.0, fill: P.sage, variant: 2 },
  { x: 704, y: 258, rotate: 30, scale: 0.96, fill: P.forest, variant: 0 },
  { x: 786, y: 258, rotate: -8, scale: 1.04, fill: P.olive, variant: 1 },
  { x: 872, y: 258, rotate: -28, scale: 0.96, fill: P.mint, variant: 2 },
  { x: 956, y: 258, rotate: 18, scale: 1.0, fill: P.forest, variant: 0 },
  { x: 1040, y: 258, rotate: -18, scale: 0.96, fill: P.sage, variant: 1 },
  { x: 1122, y: 258, rotate: 28, scale: 0.98, fill: P.olive, variant: 2 },
  { x: 1206, y: 258, rotate: -10, scale: 1.04, fill: P.forest, variant: 0 },
  { x: 1292, y: 258, rotate: 20, scale: 0.96, fill: P.mint, variant: 1 },
  { x: 1376, y: 258, rotate: -30, scale: 0.98, fill: P.sage, variant: 2 },
  { x: 1462, y: 258, rotate: 14, scale: 1.0, fill: P.forest, variant: 0 },
  { x: 1544, y: 258, rotate: -16, scale: 0.96, fill: P.olive, variant: 1 },
  { x: 1588, y: 256, rotate: 30, scale: 0.9, fill: P.sage, variant: 2 },
];

const BACK_FERNS: LeafSpot[] = [
  { x: 52, y: 218, rotate: -28, scale: 0.85, fill: P.sage },
  { x: 196, y: 196, rotate: 18, scale: 0.8, fill: P.olive },
  { x: 316, y: 176, rotate: -14, scale: 0.78, fill: P.mint },
  { x: 452, y: 170, rotate: 12, scale: 0.8, fill: P.sage },
  { x: 612, y: 176, rotate: -18, scale: 0.82, fill: P.olive },
  { x: 706, y: 170, rotate: 16, scale: 0.8, fill: P.sage },
  { x: 872, y: 174, rotate: -10, scale: 0.82, fill: P.mint },
  { x: 1010, y: 164, rotate: -14, scale: 0.78, fill: P.sage },
  { x: 1132, y: 170, rotate: 16, scale: 0.8, fill: P.olive },
  { x: 1268, y: 176, rotate: -16, scale: 0.8, fill: P.sage },
  { x: 1396, y: 170, rotate: 12, scale: 0.82, fill: P.mint },
  { x: 1516, y: 184, rotate: -18, scale: 0.8, fill: P.sage },
];

const BACK_EUCALYPTUS: LeafSpot[] = [
  { x: 26, y: 192, rotate: -18, scale: 0.95, fill: P.sage },
  { x: 166, y: 176, rotate: 10, scale: 0.9, fill: P.mint },
  { x: 354, y: 170, rotate: -10, scale: 0.88, fill: P.sage },
  { x: 516, y: 168, rotate: 14, scale: 0.86, fill: P.mint },
  { x: 668, y: 160, rotate: -12, scale: 0.9, fill: P.sage },
  { x: 840, y: 160, rotate: 8, scale: 0.88, fill: P.olive },
  { x: 968, y: 150, rotate: -10, scale: 0.85, fill: P.mint },
  { x: 1096, y: 152, rotate: 14, scale: 0.88, fill: P.sage },
  { x: 1238, y: 156, rotate: -10, scale: 0.9, fill: P.mint },
  { x: 1378, y: 164, rotate: 12, scale: 0.88, fill: P.sage },
  { x: 1584, y: 180, rotate: 16, scale: 0.92, fill: P.olive },
];

const BACK_ROUND_LEAVES: LeafSpot[] = [
  { x: 96, y: 240, rotate: -24, scale: 1.0, fill: P.sage },
  { x: 290, y: 232, rotate: 18, scale: 0.95, fill: P.mint },
  { x: 470, y: 232, rotate: -18, scale: 0.95, fill: P.olive },
  { x: 660, y: 238, rotate: 20, scale: 1.0, fill: P.sage },
  { x: 860, y: 236, rotate: -22, scale: 0.95, fill: P.mint },
  { x: 1050, y: 232, rotate: 16, scale: 0.95, fill: P.olive },
  { x: 1230, y: 238, rotate: -18, scale: 1.0, fill: P.sage },
  { x: 1410, y: 234, rotate: 20, scale: 0.95, fill: P.mint },
];

const BACK_THREE_LEAVES: LeafSpot[] = [
  { x: 176, y: 250, rotate: -20, scale: 0.72, fill: P.mint },
  { x: 396, y: 246, rotate: 14, scale: 0.68, fill: P.sage },
  { x: 578, y: 252, rotate: -10, scale: 0.72, fill: P.olive },
  { x: 728, y: 250, rotate: 18, scale: 0.68, fill: P.sage },
  { x: 906, y: 250, rotate: -16, scale: 0.7, fill: P.mint },
  { x: 1088, y: 248, rotate: 12, scale: 0.68, fill: P.sage },
  { x: 1256, y: 250, rotate: -18, scale: 0.72, fill: P.olive },
  { x: 1430, y: 248, rotate: 10, scale: 0.68, fill: P.mint },
  { x: 1576, y: 248, rotate: -12, scale: 0.7, fill: P.sage },
];

const BACK_BERRIES: Array<Spot & { berry: string; leaf: string }> = [
  { x: 30, y: 160, rotate: -8, scale: 0.85, berry: P.peach, leaf: P.sage },
  { x: 60, y: 205, rotate: 10, scale: 0.9, berry: P.mustard, leaf: P.sage },
  { x: 215, y: 215, rotate: -12, scale: 0.85, berry: P.forest, leaf: P.olive },
  { x: 370, y: 160, rotate: 8, scale: 0.8, berry: P.peach, leaf: P.sage },
  { x: 445, y: 190, rotate: 0, scale: 0.85, berry: P.mustard, leaf: P.olive },
  { x: 605, y: 90, rotate: 12, scale: 0.8, berry: P.forest, leaf: P.mint },
  { x: 655, y: 195, rotate: -10, scale: 0.85, berry: P.peach, leaf: P.sage },
  { x: 705, y: 150, rotate: 14, scale: 0.8, berry: P.mustard, leaf: P.olive },
  { x: 845, y: 180, rotate: -8, scale: 0.85, berry: P.forest, leaf: P.sage },
  { x: 1000, y: 150, rotate: 10, scale: 0.8, berry: P.mustard, leaf: P.mint },
  { x: 1095, y: 90, rotate: -12, scale: 0.8, berry: P.peach, leaf: P.sage },
  { x: 1180, y: 110, rotate: 8, scale: 0.85, berry: P.forest, leaf: P.olive },
  { x: 1300, y: 180, rotate: -10, scale: 0.8, berry: P.mustard, leaf: P.sage },
  { x: 1400, y: 150, rotate: 12, scale: 0.82, berry: P.peach, leaf: P.sage },
  { x: 1530, y: 120, rotate: -8, scale: 0.8, berry: P.forest, leaf: P.olive },
  { x: 1590, y: 245, rotate: 10, scale: 0.8, berry: P.mustard, leaf: P.sage },
];

const ROSES: Array<Spot & { outer: string; inner: string; center: string }> = [
  { x: 8, y: 196, rotate: 0, scale: 0.98, outer: P.peach, inner: P.cream, center: P.mustard },
  { x: 86, y: 148, rotate: -8, scale: 1.18, outer: P.pink, inner: P.cream, center: P.mustard, anim: "garden-flower", duration: "11s", delay: "-2s" },
  { x: 585, y: 150, rotate: 10, scale: 1.0, outer: P.peach, inner: P.cream, center: P.mustard, anim: "garden-flower", duration: "9.4s", delay: "-4.6s" },
  { x: 836, y: 212, rotate: 0, scale: 0.86, outer: P.olive, inner: P.cream, center: P.mustard },
  { x: 1190, y: 150, rotate: -6, scale: 1.16, outer: P.pink, inner: P.cream, center: P.mustard, anim: "garden-flower", duration: "12s", delay: "-1.2s" },
  { x: 1552, y: 175, rotate: 8, scale: 1.14, outer: P.mustard, inner: P.cream, center: P.forest },
];

const DAISIES: Array<Spot & { petal: string; center: string }> = [
  { x: 185, y: 96, rotate: 10, scale: 1.0, petal: P.cream, center: P.mustard },
  { x: 505, y: 92, rotate: -6, scale: 1.05, petal: P.cream, center: P.mustard, anim: "garden-flower", duration: "10.5s", delay: "-3.4s" },
  { x: 940, y: 100, rotate: 8, scale: 1.1, petal: P.cream, center: P.mustard },
  { x: 1120, y: 76, rotate: 0, scale: 0.86, petal: P.pink, center: P.mustard },
];

const SUNFLOWERS: Array<Spot & { petal: string; inner: string; center: string }> = [
  { x: 330, y: 115, rotate: 0, scale: 1.0, petal: P.mustard, inner: P.peach, center: P.forest },
  { x: 1056, y: 128, rotate: 6, scale: 0.96, petal: P.mustard, inner: P.peach, center: P.forest },
  { x: 1420, y: 115, rotate: -6, scale: 1.02, petal: P.mustard, inner: P.peach, center: P.forest, anim: "garden-flower", duration: "11.6s", delay: "-6s" },
];

const PENTAS: Array<Spot & { petal: string; center: string }> = [
  { x: 385, y: 200, rotate: -10, scale: 0.92, petal: P.mint, center: P.mustard },
  { x: 675, y: 200, rotate: 10, scale: 0.9, petal: P.cream, center: P.mustard },
  { x: 900, y: 200, rotate: 0, scale: 0.85, petal: P.pink, center: P.cream },
  { x: 1140, y: 210, rotate: 8, scale: 0.86, petal: P.cream, center: P.mustard },
  { x: 1500, y: 92, rotate: 12, scale: 0.86, petal: P.pink, center: P.cream },
];

const ANEMONES: Array<Spot & { petal: string; inner: string; center: string }> = [
  { x: 265, y: 198, rotate: 14, scale: 0.95, petal: P.peach, inner: P.cream, center: P.forest },
  { x: 745, y: 125, rotate: -8, scale: 1.12, petal: P.pink, inner: P.cream, center: P.forest, anim: "garden-flower", duration: "12.4s", delay: "-5.2s" },
  { x: 1014, y: 186, rotate: 12, scale: 1.0, petal: P.peach, inner: P.cream, center: P.forest },
  { x: 1300, y: 120, rotate: 0, scale: 0.86, petal: P.pink, inner: P.cream, center: P.forest },
  { x: 1356, y: 205, rotate: -8, scale: 0.84, petal: P.peach, inner: P.cream, center: P.forest },
];

const WILDFLOWERS: Array<Spot & { petal: string; center: string }> = [
  { x: 470, y: 206, rotate: 5, scale: 0.9, petal: P.olive, center: P.peach },
  { x: 800, y: 190, rotate: -6, scale: 0.9, petal: P.mint, center: P.peach, anim: "garden-flower", duration: "8.8s", delay: "-2.4s" },
  { x: 1262, y: 196, rotate: -8, scale: 0.92, petal: P.olive, center: P.peach },
  { x: 1462, y: 210, rotate: 6, scale: 0.8, petal: P.sage, center: P.mustard },
];

const COSMOS: Array<Spot & { petal: string; center: string }> = [
  { x: 420, y: 112, rotate: 12, scale: 0.85, petal: P.pink, center: P.mustard },
  { x: 790, y: 72, rotate: 0, scale: 0.85, petal: P.pink, center: P.mustard, anim: "garden-bloom", duration: "9.8s", delay: "-3.8s" },
  { x: 1592, y: 92, rotate: -8, scale: 0.76, petal: P.cream, center: P.mustard },
];

const TULIPS: Array<Spot & { petal: string; inner: string }> = [
  { x: 556, y: 236, rotate: -4, scale: 0.88, petal: P.pink, inner: P.cream, anim: "garden-react" },
  { x: 630, y: 228, rotate: 8, scale: 0.82, petal: P.mint, inner: P.cream },
  { x: 1226, y: 234, rotate: 6, scale: 0.85, petal: P.peach, inner: P.cream },
  { x: 1385, y: 240, rotate: -4, scale: 0.8, petal: P.pink, inner: P.cream },
];

const POMS: Array<Spot & { petal: string; alternate: string; center: string }> = [
  { x: 640, y: 70, rotate: 0, scale: 0.62, petal: P.mustard, alternate: P.cream, center: P.forest },
  { x: 870, y: 110, rotate: 20, scale: 0.55, petal: P.cream, alternate: P.mustard, center: P.forest },
  { x: 1350, y: 70, rotate: 10, scale: 0.66, petal: P.pink, alternate: P.cream, center: P.forest },
  { x: 159, y: 155, rotate: 0, scale: 0.5, petal: P.sage, alternate: P.mint, center: P.mustard },
];

const SCALLOPS: Array<Spot & { petal: string; center: string }> = [
  { x: 350, y: 200, rotate: 0, scale: 0.7, petal: P.cream, center: P.peach },
  { x: 610, y: 150, rotate: 10, scale: 0.6, petal: P.peach, center: P.cream },
  { x: 870, y: 240, rotate: 0, scale: 0.65, petal: P.pink, center: P.mustard },
  { x: 1110, y: 175, rotate: 12, scale: 0.65, petal: P.mint, center: P.mustard },
  { x: 1315, y: 235, rotate: -8, scale: 0.6, petal: P.cream, center: P.peach },
  { x: 1500, y: 165, rotate: 6, scale: 0.6, petal: P.mint, center: P.mustard },
];

const STARS: Array<Spot & { petal: string; center: string }> = [
  { x: 40, y: 115, rotate: 0, scale: 0.6, petal: P.cream, center: P.mustard },
  { x: 150, y: 225, rotate: 12, scale: 0.55, petal: P.pink, center: P.cream },
  { x: 225, y: 175, rotate: 0, scale: 0.5, petal: P.peach, center: P.cream },
  { x: 300, y: 245, rotate: 8, scale: 0.55, petal: P.cream, center: P.mustard },
  { x: 385, y: 150, rotate: 0, scale: 0.5, petal: P.pink, center: P.mustard },
  { x: 455, y: 150, rotate: 14, scale: 0.45, petal: P.mustard, center: P.forest },
  { x: 525, y: 155, rotate: 0, scale: 0.5, petal: P.peach, center: P.cream },
  { x: 565, y: 178, rotate: 10, scale: 0.42, petal: P.cream, center: P.peach },
  { x: 600, y: 105, rotate: 0, scale: 0.5, petal: P.cream, center: P.mustard },
  { x: 655, y: 250, rotate: 12, scale: 0.5, petal: P.mustard, center: P.forest },
  { x: 715, y: 170, rotate: 0, scale: 0.5, petal: P.pink, center: P.cream },
  { x: 720, y: 105, rotate: 16, scale: 0.45, petal: P.pink, center: P.cream },
  { x: 745, y: 230, rotate: 0, scale: 0.45, petal: P.cream, center: P.mustard },
  { x: 850, y: 150, rotate: 8, scale: 0.5, petal: P.mustard, center: P.forest },
  { x: 895, y: 130, rotate: 0, scale: 0.5, petal: P.pink, center: P.cream },
  { x: 985, y: 100, rotate: 10, scale: 0.45, petal: P.peach, center: P.cream },
  { x: 1005, y: 150, rotate: 0, scale: 0.45, petal: P.cream, center: P.mustard },
  { x: 1040, y: 225, rotate: 12, scale: 0.55, petal: P.cream, center: P.mustard },
  { x: 1100, y: 105, rotate: 0, scale: 0.45, petal: P.pink, center: P.mustard },
  { x: 1150, y: 150, rotate: 10, scale: 0.5, petal: P.cream, center: P.mustard },
  { x: 1250, y: 235, rotate: 0, scale: 0.5, petal: P.mustard, center: P.forest },
  { x: 1330, y: 165, rotate: 12, scale: 0.45, petal: P.cream, center: P.mustard },
  { x: 1455, y: 165, rotate: 0, scale: 0.5, petal: P.pink, center: P.cream },
  { x: 1535, y: 235, rotate: 10, scale: 0.5, petal: P.cream, center: P.mustard },
  { x: 1580, y: 140, rotate: 0, scale: 0.45, petal: P.mustard, center: P.forest },
];

const LITTLE_BLOSSOMS: Array<Spot & { petal: string; center: string }> = [
  { x: 15, y: 190, rotate: 0, scale: 0.6, petal: P.mustard, center: P.cream },
  { x: 110, y: 195, rotate: 8, scale: 0.55, petal: P.cream, center: P.mustard },
  { x: 175, y: 130, rotate: 0, scale: 0.55, petal: P.peach, center: P.cream },
  { x: 245, y: 230, rotate: 10, scale: 0.6, petal: P.cream, center: P.mustard },
  { x: 325, y: 160, rotate: 0, scale: 0.55, petal: P.pink, center: P.cream },
  { x: 400, y: 240, rotate: 12, scale: 0.55, petal: P.peach, center: P.cream },
  { x: 480, y: 245, rotate: 0, scale: 0.55, petal: P.cream, center: P.mustard },
  { x: 540, y: 210, rotate: 8, scale: 0.5, petal: P.cream, center: P.peach },
  { x: 590, y: 195, rotate: 0, scale: 0.55, petal: P.mustard, center: P.forest },
  { x: 625, y: 120, rotate: 14, scale: 0.5, petal: P.peach, center: P.cream },
  { x: 685, y: 130, rotate: 0, scale: 0.5, petal: P.cream, center: P.mustard },
  { x: 770, y: 245, rotate: 0, scale: 0.55, petal: P.pink, center: P.cream },
  { x: 825, y: 110, rotate: 10, scale: 0.5, petal: P.cream, center: P.mustard },
  { x: 855, y: 205, rotate: 0, scale: 0.5, petal: P.peach, center: P.cream },
  { x: 1005, y: 235, rotate: 12, scale: 0.55, petal: P.cream, center: P.mustard },
  { x: 1075, y: 190, rotate: 0, scale: 0.5, petal: P.pink, center: P.cream },
  { x: 1140, y: 105, rotate: 8, scale: 0.5, petal: P.mustard, center: P.cream },
  { x: 1215, y: 105, rotate: 0, scale: 0.5, petal: P.cream, center: P.mustard },
  { x: 1270, y: 150, rotate: 12, scale: 0.5, petal: P.pink, center: P.cream },
  { x: 1395, y: 130, rotate: 0, scale: 0.5, petal: P.cream, center: P.mustard },
  { x: 1440, y: 245, rotate: 10, scale: 0.55, petal: P.pink, center: P.cream },
  { x: 1510, y: 195, rotate: 0, scale: 0.5, petal: P.cream, center: P.mustard },
];

/* Foreground placements: lower, smaller, layered over the back foliage */

const FRONT_BROAD_LEAVES: LeafSpot[] = [
  { x: 14, y: 262, rotate: -24, scale: 0.6, fill: P.forest, variant: 0 },
  { x: 68, y: 260, rotate: 14, scale: 0.58, fill: P.olive, variant: 2 },
  { x: 128, y: 262, rotate: -10, scale: 0.62, fill: P.forest, variant: 1 },
  { x: 186, y: 260, rotate: 26, scale: 0.56, fill: P.sage, variant: 0 },
  { x: 244, y: 262, rotate: -28, scale: 0.6, fill: P.forest, variant: 2, anim: "garden-sway-soft", duration: "6.4s", delay: "-1.4s" },
  { x: 300, y: 260, rotate: 10, scale: 0.58, fill: P.olive, variant: 1 },
  { x: 352, y: 262, rotate: -18, scale: 0.56, fill: P.forest, variant: 0 },
  { x: 408, y: 260, rotate: 24, scale: 0.58, fill: P.sage, variant: 2 },
  { x: 460, y: 262, rotate: -8, scale: 0.5, fill: P.forest, variant: 1 },
  { x: 512, y: 260, rotate: 16, scale: 0.52, fill: P.olive, variant: 0 },
  { x: 566, y: 262, rotate: -22, scale: 0.52, fill: P.forest, variant: 2 },
  { x: 620, y: 260, rotate: 10, scale: 0.58, fill: P.sage, variant: 1, anim: "garden-sway-soft", duration: "7.6s", delay: "-3.2s" },
  { x: 676, y: 262, rotate: -14, scale: 0.58, fill: P.forest, variant: 0 },
  { x: 734, y: 260, rotate: 24, scale: 0.56, fill: P.olive, variant: 2 },
  { x: 790, y: 262, rotate: -6, scale: 0.6, fill: P.forest, variant: 1 },
  { x: 846, y: 260, rotate: 16, scale: 0.58, fill: P.sage, variant: 0 },
  { x: 902, y: 262, rotate: -28, scale: 0.58, fill: P.forest, variant: 2, anim: "garden-sway-soft", duration: "6.8s", delay: "-2.1s" },
  { x: 958, y: 260, rotate: 8, scale: 0.6, fill: P.olive, variant: 1 },
  { x: 1016, y: 262, rotate: -16, scale: 0.56, fill: P.forest, variant: 0 },
  { x: 1072, y: 260, rotate: 22, scale: 0.58, fill: P.sage, variant: 2 },
  { x: 1128, y: 262, rotate: -8, scale: 0.58, fill: P.forest, variant: 1 },
  { x: 1184, y: 260, rotate: 14, scale: 0.6, fill: P.olive, variant: 0, anim: "garden-sway-soft", duration: "7.2s", delay: "-4.4s" },
  { x: 1242, y: 262, rotate: -26, scale: 0.56, fill: P.forest, variant: 2 },
  { x: 1298, y: 260, rotate: 6, scale: 0.58, fill: P.sage, variant: 1 },
  { x: 1356, y: 262, rotate: -12, scale: 0.6, fill: P.forest, variant: 0 },
  { x: 1416, y: 260, rotate: 24, scale: 0.56, fill: P.olive, variant: 2 },
  { x: 1474, y: 262, rotate: -8, scale: 0.58, fill: P.forest, variant: 1, anim: "garden-sway-soft", duration: "6s", delay: "-0.8s" },
  { x: 1530, y: 260, rotate: 16, scale: 0.6, fill: P.sage, variant: 0 },
  { x: 1586, y: 262, rotate: -18, scale: 0.56, fill: P.forest, variant: 2 },
];

const FRONT_ROUND_LEAVES: LeafSpot[] = [
  { x: 132, y: 246, rotate: -20, scale: 0.62, fill: P.sage },
  { x: 366, y: 244, rotate: 16, scale: 0.6, fill: P.mint },
  { x: 590, y: 248, rotate: -14, scale: 0.62, fill: P.olive },
  { x: 812, y: 246, rotate: 18, scale: 0.6, fill: P.sage },
  { x: 1036, y: 248, rotate: -16, scale: 0.62, fill: P.mint },
  { x: 1272, y: 246, rotate: 14, scale: 0.6, fill: P.olive },
  { x: 1484, y: 248, rotate: -18, scale: 0.62, fill: P.sage },
];

const FRONT_THREE_LEAVES: LeafSpot[] = [
  { x: 96, y: 254, rotate: -16, scale: 0.56, fill: P.forest },
  { x: 282, y: 254, rotate: 14, scale: 0.52, fill: P.olive },
  { x: 474, y: 254, rotate: -10, scale: 0.54, fill: P.mint },
  { x: 702, y: 254, rotate: 16, scale: 0.52, fill: P.forest },
  { x: 924, y: 254, rotate: -14, scale: 0.56, fill: P.olive },
  { x: 1120, y: 254, rotate: 12, scale: 0.52, fill: P.mint },
  { x: 1322, y: 254, rotate: -18, scale: 0.56, fill: P.forest },
  { x: 1512, y: 254, rotate: 10, scale: 0.52, fill: P.sage },
];

const FRONT_BERRIES: Array<Spot & { berry: string; leaf: string }> = [
  { x: 150, y: 238, rotate: -8, scale: 0.78, berry: P.forest, leaf: P.sage },
  { x: 320, y: 226, rotate: 10, scale: 0.75, berry: P.peach, leaf: P.olive },
  { x: 490, y: 240, rotate: 0, scale: 0.78, berry: P.mustard, leaf: P.sage },
  { x: 690, y: 236, rotate: 12, scale: 0.75, berry: P.forest, leaf: P.mint },
  { x: 870, y: 240, rotate: -10, scale: 0.78, berry: P.mustard, leaf: P.olive },
  { x: 1080, y: 238, rotate: 8, scale: 0.75, berry: P.peach, leaf: P.sage },
  { x: 1240, y: 232, rotate: -10, scale: 0.78, berry: P.forest, leaf: P.olive },
  { x: 1430, y: 236, rotate: 10, scale: 0.75, berry: P.mustard, leaf: P.sage },
];

const FRONT_SCALLOPS: Array<Spot & { petal: string; center: string }> = [
  { x: 70, y: 232, rotate: 0, scale: 0.55, petal: P.peach, center: P.cream },
  { x: 230, y: 230, rotate: 8, scale: 0.6, petal: P.pink, center: P.cream },
  { x: 340, y: 238, rotate: 0, scale: 0.55, petal: P.cream, center: P.mustard },
  { x: 445, y: 238, rotate: 10, scale: 0.5, petal: P.peach, center: P.cream },
  { x: 600, y: 236, rotate: 0, scale: 0.55, petal: P.cream, center: P.mustard, anim: "garden-bloom", duration: "10.2s", delay: "-5s" },
  { x: 720, y: 240, rotate: 8, scale: 0.5, petal: P.pink, center: P.mustard },
  { x: 830, y: 236, rotate: 0, scale: 0.55, petal: P.cream, center: P.peach },
  { x: 940, y: 240, rotate: 10, scale: 0.5, petal: P.mint, center: P.mustard },
  { x: 1050, y: 236, rotate: 0, scale: 0.55, petal: P.peach, center: P.cream },
  { x: 1160, y: 240, rotate: 8, scale: 0.5, petal: P.cream, center: P.mustard },
  { x: 1265, y: 238, rotate: 0, scale: 0.55, petal: P.pink, center: P.cream },
  { x: 1370, y: 240, rotate: 10, scale: 0.5, petal: P.mustard, center: P.forest },
  { x: 1480, y: 238, rotate: 0, scale: 0.55, petal: P.cream, center: P.mustard },
  { x: 1570, y: 234, rotate: 8, scale: 0.5, petal: P.peach, center: P.cream },
];

const FRONT_BLOSSOMS: Array<Spot & { petal: string; center: string }> = [
  { x: 40, y: 244, rotate: 0, scale: 0.45, petal: P.cream, center: P.mustard },
  { x: 190, y: 240, rotate: 8, scale: 0.45, petal: P.mint, center: P.mustard },
  { x: 300, y: 234, rotate: 0, scale: 0.45, petal: P.cream, center: P.peach },
  { x: 410, y: 242, rotate: 10, scale: 0.45, petal: P.pink, center: P.cream },
  { x: 520, y: 242, rotate: 0, scale: 0.45, petal: P.cream, center: P.mustard },
  { x: 570, y: 248, rotate: 8, scale: 0.45, petal: P.peach, center: P.cream, anim: "garden-react" },
  { x: 660, y: 240, rotate: 0, scale: 0.45, petal: P.peach, center: P.cream },
  { x: 780, y: 238, rotate: 10, scale: 0.45, petal: P.pink, center: P.cream },
  { x: 890, y: 242, rotate: 0, scale: 0.45, petal: P.cream, center: P.mustard },
  { x: 1000, y: 240, rotate: 8, scale: 0.45, petal: P.mustard, center: P.cream },
  { x: 1110, y: 242, rotate: 0, scale: 0.45, petal: P.cream, center: P.peach },
  { x: 1220, y: 240, rotate: 10, scale: 0.45, petal: P.pink, center: P.cream },
  { x: 1330, y: 242, rotate: 0, scale: 0.45, petal: P.cream, center: P.mustard },
  { x: 1440, y: 240, rotate: 8, scale: 0.45, petal: P.mustard, center: P.forest },
  { x: 1550, y: 242, rotate: 0, scale: 0.45, petal: P.cream, center: P.mustard },
];

/* ------------------------------------------------------------------ */
/* SVG layers                                                          */
/* ------------------------------------------------------------------ */

function FloralScene({ layer }: { layer: "back" | "front" }) {
  return layer === "back" ? (
        <>
          {/* Dense foliage base */}
          <path
            d="M0 260 L0 212 C 70 196 130 214 210 198 C 290 182 350 202 430 190 C 510 178 570 198 650 186 C 730 174 800 194 880 180 C 960 166 1020 188 1100 174 C 1180 162 1250 186 1330 178 C 1410 168 1500 192 1600 180 L1600 260 Z"
            fill={MARQUEE}
          />
          <path
            d="M0 260 L0 236 C 90 222 180 238 280 228 C 380 218 470 236 570 226 C 670 216 760 232 860 224 C 960 216 1050 232 1150 222 C 1250 214 1340 230 1440 224 C 1520 218 1570 228 1600 224 L1600 260 Z"
            fill={MARQUEE}
          />

          {/* Background foliage */}
          {BACK_LOBE_LEAVES.map((spot, i) => (
            <Put key={`lobe${i}`} {...spot}>
              <LobedLeaf fill={spot.fill} />
            </Put>
          ))}
          {BACK_BROAD_LEAVES.map((spot, i) => (
            <Put key={`broad${i}`} {...spot}>
              <BroadLeaf fill={spot.fill} variant={spot.variant} />
            </Put>
          ))}
          {BACK_FERNS.map((spot, i) => (
            <Put key={`fern${i}`} {...spot}>
              <FernFrond fill={spot.fill} />
            </Put>
          ))}
          {BACK_EUCALYPTUS.map((spot, i) => (
            <Put key={`euc${i}`} {...spot}>
              <EucalyptusSprig fill={spot.fill} />
            </Put>
          ))}
          {BACK_ROUND_LEAVES.map((spot, i) => (
            <Put key={`round${i}`} {...spot}>
              <RoundLeaf fill={spot.fill} />
            </Put>
          ))}
          {BACK_THREE_LEAVES.map((spot, i) => (
            <Put key={`three${i}`} {...spot}>
              <ThreeLeaf fill={spot.fill} />
            </Put>
          ))}
          {BACK_BERRIES.map((spot, i) => (
            <Put key={`berry${i}`} {...spot}>
              <Berries berry={spot.berry} leaf={spot.leaf} />
            </Put>
          ))}

          {/* Statement flowers */}
          {ROSES.map((spot, i) => (
            <Put key={`rose${i}`} {...spot} lean>
              <Rose outer={spot.outer} inner={spot.inner} center={spot.center} />
            </Put>
          ))}
          {DAISIES.map((spot, i) => (
            <Put key={`daisy${i}`} {...spot} lean>
              <Daisy petal={spot.petal} center={spot.center} />
            </Put>
          ))}
          {SUNFLOWERS.map((spot, i) => (
            <Put key={`sun${i}`} {...spot} lean>
              <Sunflower petal={spot.petal} inner={spot.inner} center={spot.center} />
            </Put>
          ))}
          {ANEMONES.map((spot, i) => (
            <Put key={`anemone${i}`} {...spot} lean>
              <Anemone petal={spot.petal} inner={spot.inner} center={spot.center} />
            </Put>
          ))}
          {WILDFLOWERS.map((spot, i) => (
            <Put key={`wild${i}`} {...spot} lean>
              <Wildflower petal={spot.petal} center={spot.center} />
            </Put>
          ))}
          {COSMOS.map((spot, i) => (
            <Put key={`cosmos${i}`} {...spot} lean>
              <Cosmos petal={spot.petal} center={spot.center} />
            </Put>
          ))}
          {PENTAS.map((spot, i) => (
            <Put key={`penta${i}`} {...spot} lean>
              <Penta petal={spot.petal} center={spot.center} />
            </Put>
          ))}
          {TULIPS.map((spot, i) => (
            <Put key={`tulip${i}`} {...spot} lean>
              <TulipCup petal={spot.petal} inner={spot.inner} />
            </Put>
          ))}
          {POMS.map((spot, i) => (
            <Put key={`pom${i}`} {...spot} lean>
              <Pom petal={spot.petal} alternate={spot.alternate} center={spot.center} />
            </Put>
          ))}
          {SCALLOPS.map((spot, i) => (
            <Put key={`scallop${i}`} {...spot} lean>
              <Scallop petal={spot.petal} center={spot.center} />
            </Put>
          ))}
          {STARS.map((spot, i) => (
            <Put key={`star${i}`} {...spot} lean>
              <StarBlossom petal={spot.petal} center={spot.center} />
            </Put>
          ))}
          {LITTLE_BLOSSOMS.map((spot, i) => (
            <Put key={`little${i}`} {...spot} lean>
              <LittleBlossom petal={spot.petal} center={spot.center} />
            </Put>
          ))}
        </>
      ) : (
        <>
          {/* Foreground foliage and blossoms, layered over the back foliage */}
          <path
            d="M0 260 L0 247 C 80 239 150 249 240 243 C 330 237 410 249 500 242 C 590 235 670 249 760 242 C 850 235 930 249 1020 242 C 1110 236 1190 249 1280 242 C 1370 236 1450 249 1540 242 C 1570 240 1588 244 1600 242 L1600 260 Z"
            fill={MARQUEE}
          />
          {FRONT_BROAD_LEAVES.map((spot, i) => (
            <Put key={`fb${i}`} {...spot}>
              <BroadLeaf fill={spot.fill} variant={spot.variant} />
            </Put>
          ))}
          {FRONT_ROUND_LEAVES.map((spot, i) => (
            <Put key={`fr${i}`} {...spot}>
              <RoundLeaf fill={spot.fill} />
            </Put>
          ))}
          {FRONT_THREE_LEAVES.map((spot, i) => (
            <Put key={`ft${i}`} {...spot}>
              <ThreeLeaf fill={spot.fill} />
            </Put>
          ))}
          {FRONT_BERRIES.map((spot, i) => (
            <Put key={`fberry${i}`} {...spot}>
              <Berries berry={spot.berry} leaf={spot.leaf} />
            </Put>
          ))}
          {FRONT_SCALLOPS.map((spot, i) => (
            <Put key={`fs${i}`} {...spot} lean>
              <Scallop petal={spot.petal} center={spot.center} />
            </Put>
          ))}
          {FRONT_BLOSSOMS.map((spot, i) => (
            <Put key={`fl${i}`} {...spot} lean>
              <LittleBlossom petal={spot.petal} center={spot.center} />
            </Put>
          ))}
      </>
  );
}

/** Original artwork width in viewBox units; side copies are shifted by this. */
const SCENE_WIDTH = 1600;
/** Wider viewBox with the original scene centered at x = 800. */
const VIEW_X = -1200;
const VIEW_Y = 0;
const VIEW_WIDTH = 4000;
const VIEW_HEIGHT = 260;

function FloralCanvas({ layer }: { layer: "back" | "front" }) {
  return (
    <svg
      viewBox={`${VIEW_X} ${VIEW_Y} ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
      className="absolute inset-0 size-full overflow-hidden"
    >
      {/* Center: the original 1600×260 composition, centered in a wider viewBox */}
      <g data-garden-scene="center">
        <FloralScene layer={layer} />
      </g>

      {/* Extra clusters on both sides let ultrawide screens show more garden
          instead of scaling it up or cropping the flower heads. Hidden on
          screens too narrow to reach them. */}
      <g className="hidden md:block">
        <g
          data-garden-scene="left"
          data-garden-offset={-SCENE_WIDTH}
          transform={`translate(${-SCENE_WIDTH} 0)`}
        >
          <FloralScene layer={layer} />
        </g>
        <g
          data-garden-scene="right"
          data-garden-offset={SCENE_WIDTH}
          transform={`translate(${SCENE_WIDTH} 0)`}
        >
          <FloralScene layer={layer} />
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Garden wrapper                                                      */
/* ------------------------------------------------------------------ */

/**
 * The hero's dense floral border: flat, hand-drawn flowers and foliage
 * in three layers, rooted into the green marquee below.
 */
export function BotanicalGarden() {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [breezy, setBreezy] = useState(false);
  const reduceMotion = useMascotReducedMotion();
  const { subscribe } = useMascotBus();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => setPaused(!(entries[0]?.isIntersecting ?? true)),
      { threshold: 0.01 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const unsubscribe = subscribe((event) => {
      if (event.type !== "fly-by") return;
      setBreezy(true);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setBreezy(false), 1900);
    });
    return () => {
      unsubscribe();
      if (timer) clearTimeout(timer);
    };
  }, [subscribe, reduceMotion]);

  // Flowers lean toward the pointer while hovering the border.
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const root: HTMLDivElement = element;

    const items = Array.from(
      root.querySelectorAll<SVGGElement>("[data-garden-lean]"),
    ).map((el) => {
      const scene = el.closest<SVGGElement>("[data-garden-offset]");
      const sceneOffset = Number(scene?.dataset.gardenOffset ?? 0);
      return {
        el,
        x: Number(el.dataset.gx) + sceneOffset,
        y: Number(el.dataset.gy),
        cx: 0,
        cy: 0,
        tx: 0,
        ty: 0,
      };
    });

    const MAX_PULL = 16;
    const RADIUS = 480;
    let frame = 0;
    let last = 0;
    let pointer: { x: number; y: number } | null = null;

    function updateTargets() {
      if (!pointer) {
        for (const item of items) {
          item.tx = 0;
          item.ty = 0;
        }
        return;
      }
      const rect = root.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const scale = Math.max(rect.width / VIEW_WIDTH, rect.height / VIEW_HEIGHT);
      const offsetX = (rect.width - VIEW_WIDTH * scale) / 2;
      const offsetY = rect.height - VIEW_HEIGHT * scale;
      const vx = (pointer.x - rect.left - offsetX) / scale + VIEW_X;
      const vy = (pointer.y - rect.top - offsetY) / scale + VIEW_Y;

      for (const item of items) {
        const dx = vx - item.x;
        const dy = vy - item.y;
        const dist = Math.hypot(dx, dy);
        if (dist > RADIUS || dist < 0.01) {
          item.tx = 0;
          item.ty = 0;
          continue;
        }
        const pull = (1 - dist / RADIUS) * MAX_PULL;
        item.tx = (dx / dist) * pull;
        item.ty = (dy / dist) * pull;
      }
    }

    function tick(now: number) {
      const dt = Math.min(48, last ? now - last : 16);
      last = now;
      const ease = 1 - Math.exp(-dt / 70);
      let moving = false;
      for (const item of items) {
        item.cx += (item.tx - item.cx) * ease;
        item.cy += (item.ty - item.cy) * ease;
        if (
          Math.abs(item.tx - item.cx) < 0.05 &&
          Math.abs(item.ty - item.cy) < 0.05
        ) {
          item.cx = item.tx;
          item.cy = item.ty;
        }
        if (item.cx !== 0 || item.cy !== 0) {
          item.el.setAttribute(
            "transform",
            `translate(${item.cx.toFixed(2)} ${item.cy.toFixed(2)})`,
          );
        } else if (item.el.hasAttribute("transform")) {
          item.el.removeAttribute("transform");
        }
        if (item.tx !== item.cx || item.ty !== item.cy) moving = true;
      }
      if (moving) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
        last = 0;
      }
    }

    function start() {
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    }

    function handleMove(event: PointerEvent) {
      if (event.pointerType && event.pointerType !== "mouse") return;
      pointer = { x: event.clientX, y: event.clientY };
      updateTargets();
      start();
    }

    function handleLeave() {
      pointer = null;
      updateTargets();
      start();
    }

    function handleResize() {
      if (pointer) updateTargets();
    }

    root.addEventListener("pointermove", handleMove, { passive: true });
    root.addEventListener("pointerleave", handleLeave);
    window.addEventListener("resize", handleResize);
    return () => {
      root.removeEventListener("pointermove", handleMove);
      root.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("resize", handleResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-hero-garden=""
      className={`pointer-events-auto relative z-10 h-[7.5rem] w-full shrink-0 select-none sm:h-[9.5rem] lg:h-[12rem] xl:h-[14.5rem] 2xl:h-[16rem] ${
        paused ? "garden-paused" : ""
      } ${breezy ? "garden-breezy" : ""}`}
    >
      <FloralCanvas layer="back" />

      <div className="absolute inset-0 z-20">
        <FloralCanvas layer="front" />
      </div>
    </div>
  );
}
