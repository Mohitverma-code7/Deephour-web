"use client";

import { AnimatePresence, motion, type TargetAndTransition } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import {
  useCharacterController,
  useCharacterEvent,
} from "@/components/landing/mascots/character-animation-controller";
import { CharacterParticles } from "@/components/landing/mascots/character-particles";
import { mascotPalettes } from "@/components/landing/mascots/mascot-shell";

interface SproutCharacterProps {
  className?: string;
}

interface SproutEyeProps {
  cx: number;
  cy: number;
  r: number;
  hovered: boolean;
  idleActive: boolean;
  looking: boolean;
  happy: boolean;
}

function SproutEye({ cx, cy, r, hovered, idleActive, looking, happy }: SproutEyeProps) {
  const p = mascotPalettes.light;
  const blink = idleActive && !hovered && !happy;
  return (
    <motion.g
      data-layer="eyes"
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
      animate={
        hovered
          ? {
              scale: idleActive ? [1.14, 1.18, 1.14] : 1.16,
              transition: idleActive
                ? { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.2 },
            }
          : { scale: statusScale(happy), transition: { duration: 0.22 } }
      }
    >
      <motion.g
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        animate={
          blink
            ? { scaleY: [1, 1, 0.12, 1, 1] }
            : { scaleY: 1 }
        }
        transition={
          blink
            ? {
                duration: 4.9,
                times: [0, 0.9, 0.94, 0.98, 1],
                repeat: Infinity,
                repeatDelay: 0.4,
                ease: "easeInOut",
                delay: 1.1,
              }
            : { duration: 0.15 }
        }
      >
        <circle cx={cx} cy={cy} r={r} fill={p.eye} stroke={p.outline} strokeWidth={4.2} />
        <motion.g
          animate={{ x: looking ? 2.6 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <circle cx={cx + 1.3} cy={cy + 1.2} r={r * 0.44} fill={p.pupil} />
          <circle cx={cx - 0.4} cy={cy - 0.9} r={r * 0.17} fill={p.light} />
        </motion.g>
      </motion.g>
    </motion.g>
  );
}

function statusScale(happy: boolean) {
  return happy ? 1.08 : 1;
}

/** SproutCharacter: planning, growth and intention. */
export function SproutCharacter({ className }: SproutCharacterProps) {
  const p = mascotPalettes.light;
  const { inView, tabVisible, reducedMotion, setCharacterBusy } = useCharacterController();
  const idleActive = inView && tabVisible && !reducedMotion;

  const [hovered, setHovered] = useState(false);
  const [checking, setChecking] = useState(false);
  const [checkSeq, setCheckSeq] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [looking, setLooking] = useState(false);
  const [lookSeq, setLookSeq] = useState(0);

  useEffect(() => {
    if (!checking) return;
    const timer = window.setTimeout(() => setChecking(false), 3300);
    return () => window.clearTimeout(timer);
  }, [checking, checkSeq]);

  useEffect(() => {
    if (lookSeq === 0) return;
    setLooking(true);
    const timer = window.setTimeout(() => setLooking(false), 1600);
    return () => window.clearTimeout(timer);
  }, [lookSeq]);

  useEffect(() => {
    setCharacterBusy("sprout", hovered || checking || looking);
    return () => setCharacterBusy("sprout", false);
  }, [hovered, checking, looking, setCharacterBusy]);

  useCharacterEvent("sleepyhead-run", () => {
    setLookSeq((seq) => seq + 1);
  });

  function activate() {
    setChecking(true);
    setCheckSeq((seq) => seq + 1);
    setBurstKey((key) => key + 1);
  }

  const happy = checking;
  const swinging = !reducedMotion && (hovered || looking);

  const wrapperAnimate: TargetAndTransition = hovered
    ? reducedMotion
      ? { y: 0, rotate: 0 }
      : {
          y: [0, -8, 0, -3, 0],
          rotate: [-2.2, 2.2, -2.2, 2.2, -2.2],
          transition: { duration: 0.62, repeat: Infinity, ease: "easeInOut" },
        }
    : checking
      ? reducedMotion
        ? { y: 0, rotate: 0 }
        : {
            y: [0, -9, 0],
            rotate: [0, 2, 0],
            transition: { duration: 0.55, ease: "easeOut" },
          }
      : looking
        ? { rotate: 3.2, y: 0, transition: { type: "spring", stiffness: 240, damping: 18 } }
        : idleActive || !reducedMotion
          ? {
              y: idleActive ? [0, -2.4, 0] : 0,
              rotate: idleActive ? [-1.4, 1.5, -1.4] : 0,
              transition: idleActive
                ? { duration: 4.6, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.3 },
            }
          : { y: 0, rotate: 0 };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Sprout, the planning leaf character. Press to see a tiny checklist."
      data-sprout-state={checking ? "checking" : hovered ? "hover" : looking ? "looking" : "idle"}
      className={cn(
        "relative block shrink-0 cursor-pointer touch-manipulation select-none rounded-full outline-offset-4",
        className,
      )}
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        setHovered(true);
        setBurstKey((key) => key + 1);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        setHovered(false);
      }}
      onClick={activate}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate();
        }
      }}
    >
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[6%] left-1/2 h-2 w-[42%] -translate-x-1/2 rounded-full bg-ink/12 blur-[1px]"
        animate={{ scaleX: hovered ? 0.82 : 1, opacity: hovered ? 0.08 : 0.12 }}
        transition={{ duration: 0.25 }}
      />
      <motion.div animate={wrapperAnimate} className="relative h-full w-full">
        <svg
          viewBox="0 0 200 200"
          className="block h-full w-full overflow-visible"
          aria-hidden="true"
          focusable="false"
        >
          {/* legs */}
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}
            animate={
              hovered && !reducedMotion
                ? { rotate: [-10, 10, -10], transition: { duration: 0.5, repeat: Infinity, ease: "easeInOut" } }
                : { rotate: 0, transition: { duration: 0.25 } }
            }
          >
            <path d="M88 166 C 86 176 87 182 82 187" fill="none" stroke={p.outline} strokeWidth={6} strokeLinecap="round" />
            <ellipse cx={78} cy={188} rx={9} ry={5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
          </motion.g>
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}
            animate={
              hovered && !reducedMotion
                ? { rotate: [10, -10, 10], transition: { duration: 0.5, repeat: Infinity, ease: "easeInOut" } }
                : { rotate: 0, transition: { duration: 0.25 } }
            }
          >
            <path d="M112 166 C 114 176 113 182 119 186" fill="none" stroke={p.outline} strokeWidth={6} strokeLinecap="round" />
            <ellipse cx={123} cy={187} rx={9} ry={5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
          </motion.g>

          {/* arms */}
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "94% 30%" }}
            animate={
              swinging
                ? {
                    rotate: hovered ? [52, 72, 52] : 24,
                    transition: hovered
                      ? { duration: 0.55, repeat: Infinity, ease: "easeInOut" }
                      : { type: "spring", stiffness: 260, damping: 16 },
                  }
                : { rotate: [0, 8, 0], transition: idleActive ? { duration: 3.2, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 } }
            }
          >
            <path d="M64 130 C 48 136 38 128 32 116" fill="none" stroke={p.outline} strokeWidth={6} strokeLinecap="round" />
          </motion.g>
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "6% 30%" }}
            animate={
              swinging
                ? {
                    rotate: hovered ? [-52, -72, -52] : -24,
                    transition: hovered
                      ? { duration: 0.55, repeat: Infinity, ease: "easeInOut" }
                      : { type: "spring", stiffness: 260, damping: 16 },
                  }
                : { rotate: [0, -8, 0], transition: idleActive ? { duration: 3.2, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 } }
            }
          >
            <path d="M136 130 C 152 136 162 128 168 116" fill="none" stroke={p.outline} strokeWidth={6} strokeLinecap="round" />
          </motion.g>

          {/* main leaves */}
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
            animate={
              hovered && idleActive
                ? { rotate: [8, 18, 8], transition: { duration: 0.7, repeat: Infinity, ease: "easeInOut" } }
                : idleActive
                  ? { rotate: [-8, 10, -8], transition: { duration: 3.6, repeat: Infinity, ease: "easeInOut" } }
                  : { rotate: 0 }
            }
          >
            <path
              d="M100 68 C 96 50 103 32 124 24 C 128 44 118 62 100 68 Z"
              fill={p.accent}
              stroke={p.outline}
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <path d="M103 64 C 107 52 112 42 119 32" fill="none" stroke={p.outline} strokeOpacity={0.45} strokeWidth={3} strokeLinecap="round" />
          </motion.g>
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "60% 100%" }}
            animate={
              hovered && idleActive
                ? { rotate: [4, -12, 4], transition: { duration: 0.8, repeat: Infinity, ease: "easeInOut" } }
                : idleActive
                  ? { rotate: [6, -9, 6], transition: { duration: 4.2, repeat: Infinity, ease: "easeInOut" } }
                  : { rotate: 0 }
            }
          >
            <path
              d="M98 68 C 86 62 78 48 80 34 C 94 42 102 54 98 68 Z"
              fill={p.soft}
              stroke={p.outline}
              strokeWidth={4}
              strokeLinejoin="round"
            />
          </motion.g>

          {/* two extra tiny leaves that grow on hover */}
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
            animate={
              hovered
                ? { opacity: 1, scale: 1, y: -2 }
                : { opacity: 0, scale: 0.1, y: 4 }
            }
            transition={{ type: "spring", stiffness: 240, damping: 14 }}
          >
            <path
              d="M84 64 C 76 60 71 52 72 44 C 80 47 86 55 84 64 Z"
              fill={p.sage}
              stroke={p.outline}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
            <path
              d="M116 60 C 124 55 129 47 127 39 C 120 43 114 51 116 60 Z"
              fill="#b5ceb2"
              stroke={p.outline}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
          </motion.g>

          {/* body */}
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
            animate={
              idleActive
                ? { scaleY: [1, 1.018, 1], transition: { duration: 3.9, repeat: Infinity, ease: "easeInOut" } }
                : { scaleY: 1 }
            }
          >
            <path
              d="M100 68 C 121 71 136 95 135 122 C 134 151 119 170 100 170 C 80 170 64 152 62 124 C 60 95 78 71 100 68 Z"
              fill={p.body}
              stroke={p.outline}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <path
              d="M78 152 C 88 163 114 163 124 151"
              fill="none"
              stroke={p.light}
              strokeOpacity={0.22}
              strokeWidth={6}
              strokeLinecap="round"
            />
          </motion.g>

          {/* face */}
          <SproutEye cx={84} cy={113} r={9.5} hovered={hovered} idleActive={idleActive} looking={looking} happy={happy} />
          <SproutEye cx={116} cy={113} r={9.5} hovered={hovered} idleActive={idleActive} looking={looking} happy={happy} />

          <circle cx={68} cy={130} r={3} fill={p.accent} />
          <circle cx={132} cy={130} r={3} fill={p.accent} />
          <circle cx={75} cy={136} r={2} fill={p.accent} />
          <circle cx={125} cy={136} r={2} fill={p.accent} />

          <motion.path
            animate={
              happy
                ? { d: "M87 127 Q 100 143 113 127" }
                : hovered
                  ? { d: "M88 129 Q 100 141 112 129" }
                  : { d: "M88 130 Q 100 140 112 130" }
            }
            transition={{ duration: 0.2 }}
            fill="none"
            stroke={p.outline}
            strokeWidth={4.5}
            strokeLinecap="round"
          />

          <CharacterParticles
            kind="botanical"
            active={hovered || checking}
            burstKey={burstKey}
            cx={100}
            cy={92}
            count={6}
            spread={44}
            scale={0.9}
            loop={false}
          />
        </svg>
      </motion.div>

      {/* tiny handwritten checklist */}
      <AnimatePresence>
        {checking && (
          <div
            className="pointer-events-none absolute bottom-[86%] right-[-4px] z-30"
            aria-hidden="true"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, rotate: 4, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, rotate: -3, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.94 }}
              transition={{ type: "spring", stiffness: 250, damping: 17 }}
              className="w-[5.6rem] rounded-[3px] border-[1.5px] border-ink/80 bg-cream px-1.5 py-1.5 text-ink shadow-[2px_3px_0_rgba(21,23,20,0.13)]"
            >
              <div className="mb-1 font-serif text-[10px] italic leading-none">today</div>
              {[0, 1, 2].map((row) => (
                <div key={row} className="flex items-center gap-1 py-[1.5px]">
                  <span className="relative grid h-2.5 w-2.5 shrink-0 place-items-center border border-ink/65">
                    {row === 0 && (
                      <svg viewBox="0 0 12 12" className="absolute -right-1 -top-1 h-3 w-3 overflow-visible">
                        <motion.path
                          d="M1 6 L4.5 9 L11 1"
                          fill="none"
                          stroke="#254d3a"
                          strokeWidth={2.4}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.45, delay: 0.28, ease: "easeOut" }}
                        />
                      </svg>
                    )}
                  </span>
                  <svg viewBox="0 0 48 7" className="h-1.5 w-full" aria-hidden="true">
                    <path
                      d={row === 0 ? "M1 4 C 8 1 14 6 20 3 C 27 1 35 5 46 3" : "M1 4 C 9 2 15 5 22 3 C 30 2 38 5 45 3"}
                      fill="none"
                      stroke="#151714"
                      strokeOpacity={row === 0 ? 0.62 : 0.35}
                      strokeWidth={1.4}
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              ))}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
