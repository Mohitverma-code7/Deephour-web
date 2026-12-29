"use client";

import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { PipMascot } from "@/components/landing/mascots/pip-mascot";
import { useMascot, useMascotBus } from "@/components/landing/mascots/mascot-provider";

interface FlyingExplorerProps {
  sectionRef: RefObject<HTMLElement | null>;
  skyRef: RefObject<HTMLDivElement | null>;
}

interface Geometry {
  left: number;
  top: number;
  width: number;
  height: number;
  size: number;
}

interface FlightProfile {
  duration: number;
  times: number[];
  xs: number[];
  ys: number[];
  rot: number[];
  sx: number[];
  sy: number[];
}

/** Normalised waypoints of a closed, organic loop through the open sky band. */
const WAYPOINTS = [
  { x: 0.05, y: 0.56 },
  { x: 0.11, y: 0.28 },
  { x: 0.27, y: 0.12 },
  { x: 0.48, y: 0.2 },
  { x: 0.64, y: 0.42 },
  { x: 0.82, y: 0.2 },
  { x: 0.94, y: 0.46 },
  { x: 0.88, y: 0.74 },
  { x: 0.69, y: 0.86 },
  { x: 0.5, y: 0.74 },
  { x: 0.3, y: 0.86 },
  { x: 0.12, y: 0.8 },
] as const;

const SAMPLES_PER_SEGMENT = 12;
const DEFAULT_FLIGHT_DURATION = 27;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/** Closed Catmull-Rom spline through the waypoints, sampled evenly per segment. */
function sampleLoop(): { x: number; y: number }[] {
  const pts = WAYPOINTS;
  const n = pts.length;
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    for (let s = 0; s < SAMPLES_PER_SEGMENT; s++) {
      const t = s / SAMPLES_PER_SEGMENT;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
      const y =
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
      out.push({ x: clamp(x, 0, 1), y: clamp(y, 0, 1) });
    }
  }
  out.push({ ...out[0] });
  return out;
}

/** Non-uniform time mapping: slows to a brief hover at two spots. */
function buildTimes(points: { x: number; y: number }[]): number[] {
  const n = points.length;
  const dist: number[] = [0];
  for (let i = 1; i < n; i++) {
    dist[i] = dist[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  }
  const total = dist[n - 1] || 1;

  const speed = (u: number) => {
    const hoverA = 1 - 0.76 * Math.exp(-Math.pow((u - 0.3) / 0.045, 2));
    const hoverB = 1 - 0.66 * Math.exp(-Math.pow((u - 0.72) / 0.04, 2));
    const pulse = 1 + 0.22 * Math.sin(u * Math.PI * 4 + 0.6);
    return Math.max(0.18, hoverA * hoverB * pulse);
  };

  const steps = 360;
  const cumulative: number[] = [0];
  for (let s = 1; s <= steps; s++) {
    const u = s / steps;
    cumulative.push(cumulative[s - 1] + 1 / steps / speed(u));
  }
  const totalTime = cumulative[steps];
  const at = (u: number) => {
    const pos = u * steps;
    const i0 = Math.min(steps, Math.floor(pos));
    const i1 = Math.min(steps, i0 + 1);
    const f = pos - i0;
    return cumulative[i0] + (cumulative[i1] - cumulative[i0]) * f;
  };

  const times = points.map((_, i) => at(dist[i] / total) / totalTime);
  times[0] = 0;
  times[n - 1] = 1;
  return times;
}

function buildProfile(width: number, height: number, duration: number): FlightProfile {
  const points = sampleLoop();
  const n = points.length;
  const times = buildTimes(points);
  const px = points.map((p) => ({ x: p.x * width, y: p.y * height }));

  const speeds = new Array<number>(n).fill(0);
  for (let i = 0; i < n - 1; i++) {
    const dt = Math.max(1e-4, times[i + 1] - times[i]);
    speeds[i] = Math.hypot(px[i + 1].x - px[i].x, px[i + 1].y - px[i].y) / dt;
  }
  speeds[n - 1] = speeds[n - 2];
  const average = speeds.reduce((sum, v) => sum + v, 0) / n || 1;

  const dirs = points.map((_, i) => {
    const prev = px[Math.max(0, i - 1)];
    const next = px[Math.min(n - 1, i + 1)];
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const len = Math.hypot(dx, dy) || 1;
    return { x: dx / len, y: dy / len };
  });

  const rot = new Array<number>(n).fill(0);
  const sx = new Array<number>(n).fill(1);
  const sy = new Array<number>(n).fill(1);

  for (let i = 0; i < n; i++) {
    const dir = dirs[i];
    const prevDir = dirs[Math.max(0, i - 1)];
    // Lean forward while speeding up, back while slowing down.
    const accel = (speeds[i] - speeds[Math.max(0, i - 1)]) / average;
    const lean = clamp(accel * 6, -4.5, 4.5);
    // Tilt with the horizontal direction of travel.
    const tilt = clamp(dir.x * 13, -13, 13);
    rot[i] = clamp(tilt + lean, -17, 17);

    // A touch of squash and stretch through tighter turns.
    const turn = Math.atan2(
      prevDir.x * dir.y - prevDir.y * dir.x,
      prevDir.x * dir.x + prevDir.y * dir.y,
    );
    const squash = clamp(Math.abs(turn) * 2.2, 0, 0.045);
    sx[i] = 1 + squash * 0.7;
    sy[i] = 1 - squash;
  }
  rot[n - 1] = rot[0];
  sx[n - 1] = sx[0];
  sy[n - 1] = sy[0];

  return {
    duration,
    times,
    xs: points.map((p) => p.x),
    ys: points.map((p) => p.y),
    rot,
    sx,
    sy,
  };
}

/**
 * Pip in flight: explores a closed curved path inside the hero's open sky band,
 * above the garden and clear of the headline, copy and buttons.
 */
export function FlyingExplorer({ sectionRef, skyRef }: FlyingExplorerProps) {
  const reduceMotion = useReducedMotion();
  const { config, active } = useMascot("explorer");
  const { emit } = useMascotBus();

  const flightX = useMotionValue(0);
  const flightY = useMotionValue(0);
  const flightRotate = useMotionValue(0);
  const flightScaleX = useMotionValue(1);
  const flightScaleY = useMotionValue(1);
  const lookX = useMotionValue(0);
  const lookY = useMotionValue(0);

  const mascotRef = useRef<HTMLDivElement>(null);
  const elapsedRef = useRef(0);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const lookCurrent = useRef({ x: 0, y: 0 });
  const positionedRef = useRef(false);

  const [geometry, setGeometry] = useState<Geometry | null>(null);
  const [inView, setInView] = useState(true);

  const profile = useMemo(
    () =>
      geometry
        ? buildProfile(
            geometry.width,
            geometry.height,
            DEFAULT_FLIGHT_DURATION / Math.max(0.1, config.speed),
          )
        : null,
    [geometry, config.speed],
  );

  /* Measure the open sky band so the flight area follows every breakpoint. */
  useEffect(() => {
    const section = sectionRef.current;
    const sky = skyRef.current;
    if (!section || !sky) return;

    function measure() {
      const hero = sectionRef.current;
      const band = skyRef.current;
      if (!hero || !band) return;
      const heroRect = hero.getBoundingClientRect();
      const bandRect = band.getBoundingClientRect();
      const size = mascotRef.current?.offsetWidth || 96;

      // Inset the edges so the tilted body always stays clear of the copy.
      // The lower range reaches a little into the flower tips for soft dips.
      const insetX = 12;
      const insetTop = 16;
      const insetBottom = 6;
      const flowerOverlap = Math.min(48, bandRect.height * 0.35);
      const left = bandRect.left - heroRect.left + insetX;
      const top = bandRect.top - heroRect.top + insetTop;
      const width = Math.max(1, bandRect.width - size - insetX * 2);
      const height = Math.max(1, bandRect.height + flowerOverlap - size - insetTop - insetBottom);

      if (!positionedRef.current) {
        positionedRef.current = true;
        flightX.set(left + 0.55 * width);
        flightY.set(top + 0.5 * height);
      }

      setGeometry((prev) => {
        if (
          prev &&
          Math.abs(prev.left - left) < 0.5 &&
          Math.abs(prev.top - top) < 0.5 &&
          Math.abs(prev.width - width) < 0.5 &&
          Math.abs(prev.height - height) < 0.5 &&
          prev.size === size
        ) {
          return prev;
        }
        return { left, top, width, height, size };
      });
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    observer.observe(sky);
    if (mascotRef.current) observer.observe(mascotRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [sectionRef, skyRef, flightX, flightY]);

  /* Pause flight when the hero leaves the viewport. */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.02 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef]);

  /* Track the pointer over the hero for gentle look-at behaviour. */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    function handleMove(event: PointerEvent) {
      if (event.pointerType && event.pointerType !== "mouse") return;
      const hero = sectionRef.current;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      pointerRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }
    function handleLeave() {
      pointerRef.current = null;
    }

    section.addEventListener("pointermove", handleMove, { passive: true });
    section.addEventListener("pointerleave", handleLeave);
    window.addEventListener("blur", handleLeave);
    return () => {
      section.removeEventListener("pointermove", handleMove);
      section.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
    };
  }, [sectionRef]);

  /* Main flight loop: writes transforms to motion values without re-renders. */
  useEffect(() => {
    if (!profile || !geometry) return;
    const geo = geometry;

    if (reduceMotion) {
      flightX.set(geo.left + 0.7 * geo.width);
      flightY.set(geo.top + 0.45 * geo.height);
      flightRotate.set(0);
      flightScaleX.set(1);
      flightScaleY.set(1);
      lookX.set(0);
      lookY.set(0);
      return;
    }

    if (!inView || typeof window === "undefined") return;

    let raf = 0;
    let last = performance.now();
    const durationMs = profile.duration * 1000;
    const { times, xs, ys, rot, sx, sy } = profile;

    function tick(now: number) {
      const dt = Math.min(64, Math.max(0, now - last));
      last = now;
      const previous = elapsedRef.current;
      elapsedRef.current += dt;
      // Let nearby flowers know when Pip glides past.
      if (Math.floor(previous / 9000) !== Math.floor(elapsedRef.current / 9000)) {
        emit({ type: "fly-by", source: "explorer" });
      }

      const p = (elapsedRef.current % durationMs) / durationMs;
      let lo = 0;
      let hi = times.length - 1;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (times[mid] <= p) lo = mid;
        else hi = mid;
      }
      const span = times[hi] - times[lo] || 1;
      const f = clamp((p - times[lo]) / span, 0, 1);
      const lerp = (arr: number[]) => arr[lo] + (arr[hi] - arr[lo]) * f;

      const px = geo.left + lerp(xs) * geo.width;
      const py = geo.top + lerp(ys) * geo.height;

      flightX.set(px);
      flightY.set(py);
      flightRotate.set(lerp(rot));
      flightScaleX.set(lerp(sx));
      flightScaleY.set(lerp(sy));

      // Default gaze follows the direction of travel.
      const vx = (xs[hi] - xs[lo]) * geo.width;
      const vy = (ys[hi] - ys[lo]) * geo.height;
      const vLen = Math.hypot(vx, vy) || 1;
      let targetX = (vx / vLen) * 0.8;
      let targetY = (vy / vLen) * 0.65;

      // Near the cursor, glance toward it instead.
      const pointer = pointerRef.current;
      if (pointer) {
        const cx = geo.left + px + geo.size * 0.5;
        const cy = geo.top + py + geo.size * 0.5;
        const dx = pointer.x - cx;
        const dy = pointer.y - cy;
        const dist = Math.hypot(dx, dy);
        const near = Math.max(190, geo.size * 1.8);
        if (dist < near) {
          const weight = 1 - dist / near;
          const inv = 1 / (dist || 1);
          targetX = targetX * (1 - weight) + (dx * inv) * 1.1 * weight;
          targetY = targetY * (1 - weight) + (dy * inv) * 1.1 * weight;
        }
      }

      lookCurrent.current.x += (targetX - lookCurrent.current.x) * 0.12;
      lookCurrent.current.y += (targetY - lookCurrent.current.y) * 0.12;
      lookX.set(clamp(lookCurrent.current.x, -1, 1));
      lookY.set(clamp(lookCurrent.current.y, -1, 1));

      raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [
    profile,
    geometry,
    reduceMotion,
    inView,
    flightX,
    flightY,
    flightRotate,
    flightScaleX,
    flightScaleY,
    lookX,
    lookY,
    emit,
  ]);

  return (
    <div
      aria-hidden="true"
      data-flying-mascot=""
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      <motion.div
        ref={mascotRef}
        style={{
          x: flightX,
          y: flightY,
          rotate: flightRotate,
          scaleX: flightScaleX,
          scaleY: flightScaleY,
          opacity: geometry ? 1 : 0,
        }}
        className="pointer-events-auto absolute left-0 top-0 w-20 will-change-transform sm:w-24 lg:w-28"
      >
        <PipMascot
          tone="light"
          flying
          active={inView && active}
          lookX={lookX}
          lookY={lookY}
          className="w-full"
        />
      </motion.div>
    </div>
  );
}
