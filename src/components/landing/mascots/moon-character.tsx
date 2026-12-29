"use client";

import { AnimatePresence, motion, type TargetAndTransition } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import {
  useCharacterController,
  useCharacterEvent,
} from "@/components/landing/mascots/character-animation-controller";
import { CharacterParticles } from "@/components/landing/mascots/character-particles";
import { HandwrittenSpeechBubble } from "@/components/landing/mascots/handwritten-speech-bubble";
import { mascotPalettes } from "@/components/landing/mascots/mascot-shell";

interface MoonCharacterProps {
  className?: string;
}

/** MoonCharacter: reflect and grow. */
export function MoonCharacter({ className }: MoonCharacterProps) {
  const p = mascotPalettes.light;
  const { inView, tabVisible, reducedMotion, setCharacterBusy } = useCharacterController();
  const idleActive = inView && tabVisible && !reducedMotion;

  const [hovered, setHovered] = useState(false);
  const [message, setMessage] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [clickSeq, setClickSeq] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [reacting, setReacting] = useState(false);
  const [reactSeq, setReactSeq] = useState(0);

  const happy = hovered || message;

  useEffect(() => {
    if (!clicked && !message) return;
    const timers: number[] = [];
    if (message) timers.push(window.setTimeout(() => setMessage(false), 3500));
    if (clicked) timers.push(window.setTimeout(() => setClicked(false), 3700));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [clicked, message, clickSeq]);

  useEffect(() => {
    if (reactSeq === 0) return;
    setReacting(true);
    const timer = window.setTimeout(() => setReacting(false), 1600);
    return () => window.clearTimeout(timer);
  }, [reactSeq]);

  useEffect(() => {
    setCharacterBusy("moon", hovered || message || clicked || reacting);
    return () => setCharacterBusy("moon", false);
  }, [hovered, message, clicked, reacting, setCharacterBusy]);

  useCharacterEvent("sleepyhead-run", () => {
    setReactSeq((seq) => seq + 1);
  });

  function activate() {
    setMessage(true);
    setClicked(true);
    setClickSeq((seq) => seq + 1);
    setBurstKey((key) => key + 1);
  }

  const seed = clickSeq;

  const wrapperAnimate: TargetAndTransition = clicked
    ? {
        y: 0,
        rotate: reducedMotion ? 0 : [0, -3, 2, 0],
        x: 0,
        transition: reducedMotion
          ? { duration: 0.2 }
          : { duration: 3.4, ease: "easeInOut" },
      }
    : happy || reacting
      ? reducedMotion
        ? { y: 0, rotate: 0, x: 0 }
        : {
            y: [0, -8, 0],
            rotate: [0, 4, 0, -3, 0],
            transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          }
      : {
          y: idleActive ? [0, -2.4, 0] : 0,
          rotate: idleActive ? [-3, 2.6, -3] : 0,
          transition: idleActive
            ? { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.3 },
        };

  const leftArmAnimate: TargetAndTransition = happy
    ? reducedMotion
      ? { rotate: 62 }
      : {
          rotate: [58, 70, 58],
          transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
        }
    : reacting
      ? { rotate: 34, transition: { type: "spring", stiffness: 240, damping: 16 } }
      : idleActive
        ? {
            rotate: [-5, 7, -5],
            transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          }
        : { rotate: 0 };

  const rightArmAnimate: TargetAndTransition = reacting
    ? {
        rotate: expandedWave(reducedMotion),
        transition: reducedMotion
          ? { duration: 0.2 }
          : { duration: 1.5, ease: "easeInOut" },
      }
    : clicked
      ? { rotate: -86, transition: { type: "spring", stiffness: 240, damping: 16 } }
      : happy
        ? reducedMotion
          ? { rotate: -62 }
          : {
              rotate: [-58, -70, -58],
              transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
            }
        : idleActive
          ? {
              rotate: [4, -5, 4],
              transition: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.2 },
            }
          : { rotate: 0 };

  const orbitAnimate: TargetAndTransition = idleActive
    ? {
        rotate: [0, 360],
        transition: {
          duration: hovered || clicked ? 6 : 14,
          repeat: Infinity,
          ease: "linear",
        },
      }
    : { rotate: 0 };

  const twinkle = idleActive && !hovered && !clicked;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Crescent, the sleepy moon. Press to catch a falling star."
      data-moon-state={
        reacting ? "waving" : clicked ? "catching" : hovered ? "happy" : message ? "message" : "idle"
      }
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
        className="absolute bottom-[4%] left-1/2 h-2 w-[44%] -translate-x-1/2 rounded-full bg-ink/12 blur-[1px]"
        animate={{ scaleX: happy || clicked ? 0.8 : 1, opacity: happy || clicked ? 0.08 : 0.12 }}
        transition={{ duration: 0.3 }}
      />
      <motion.div animate={wrapperAnimate} className="relative h-full w-full">
        <svg
          viewBox="0 0 200 200"
          className="block h-full w-full overflow-visible"
          aria-hidden="true"
          focusable="false"
        >
          {/* tiny nearby stars that twinkle while idle */}
          {[
            { x: 34, y: 58, s: 0.72, d: 0, dur: 3.4 },
            { x: 168, y: 44, s: 0.9, d: 1.1, dur: 4.1 },
            { x: 168, y: 142, s: 0.62, d: 0.6, dur: 3.8 },
          ].map((star) => (
            <motion.g
              key={`${star.x}-${star.y}`}
              transform={`translate(${star.x} ${star.y}) scale(${star.s})`}
              animate={
                twinkle
                  ? {
                      opacity: [0.25, 0.95, 0.25],
                      scale: [0.82, 1.12, 0.82],
                      transition: {
                        duration: star.dur,
                        delay: star.d,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }
                  : { opacity: 0.28, scale: 0.86 }
              }
            >
              <path
                d="M0 -8 L2 -2.4 L8 0 L2 2.4 L0 8 L-2 2.4 L-8 0 L-2 -2.4 Z"
                fill={p.accent}
                stroke={p.outline}
                strokeWidth={2.4}
                strokeLinejoin="round"
              />
            </motion.g>
          ))}

          {/* orbiting star and dotted path */}
          <motion.g
            style={{ transformBox: "view-box", transformOrigin: "102px 112px" }}
            animate={orbitAnimate}
          >
            <circle
              cx={102}
              cy={112}
              r={66}
              fill="none"
              stroke={p.soft}
              strokeOpacity={0.7}
              strokeWidth={2.5}
              strokeDasharray="1 10"
              strokeLinecap="round"
            />
            <path
              d="M162 42 L 166 52 L 176 56 L 166 60 L 162 70 L 158 60 L 148 56 L 158 52 Z"
              fill={p.accent}
              stroke={p.outline}
              strokeWidth={3.5}
              strokeLinejoin="round"
            />
          </motion.g>

          {/* legs */}
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}
            animate={
              idleActive && !clicked
                ? {
                    rotate: [-3, 3, -3],
                    transition: { duration: 3.6, repeat: Infinity, ease: "easeInOut" },
                  }
                : { rotate: 0 }
            }
          >
            <path d="M96 160 C 95 170 96 178 91 183" fill="none" stroke={p.outline} strokeWidth={6} strokeLinecap="round" />
            <ellipse cx={87} cy={185} rx={8} ry={5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
          </motion.g>
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}
            animate={
              idleActive && !clicked
                ? {
                    rotate: [3, -3, 3],
                    transition: { duration: 3.6, repeat: Infinity, ease: "easeInOut" },
                  }
                : { rotate: 0 }
            }
          >
            <path d="M116 152 C 118 164 117 172 122 177" fill="none" stroke={p.outline} strokeWidth={6} strokeLinecap="round" />
            <ellipse cx={126} cy={179} rx={8} ry={5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
          </motion.g>

          {/* arms */}
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "88% 20%" }}
            animate={leftArmAnimate}
          >
            <path d="M68 112 C 54 108 44 100 40 88" fill="none" stroke={p.outline} strokeWidth={6} strokeLinecap="round" />
          </motion.g>
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "20% 25%" }}
            animate={rightArmAnimate}
          >
            <path d="M120 140 C 134 146 146 142 152 132" fill="none" stroke={p.outline} strokeWidth={6} strokeLinecap="round" />
          </motion.g>

          {/* crescent body */}
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 70%" }}
            animate={
              happy && !reducedMotion
                ? {
                    scaleY: [1, 1.02, 1],
                    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                  }
                : { scaleY: 1 }
            }
          >
            <path
              d="M118 64 C 74 66 50 98 60 132 C 68 158 96 172 130 158 C 106 150 88 128 92 104 C 95 86 106 72 118 64 Z"
              fill={p.body}
              stroke={p.outline}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <path
              d="M72 132 C 80 146 96 154 112 156"
              fill="none"
              stroke={p.light}
              strokeOpacity={0.22}
              strokeWidth={5}
              strokeLinecap="round"
            />
          </motion.g>

          {/* normal open eyes (idle or catching) */}
          <motion.g
            animate={{ opacity: clicked || (!happy && !reacting) ? 1 : 0 }}
            transition={{ duration: 0.16 }}
          >
            {[80, 104].map((cx, index) => (
              <motion.g
                key={cx}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                animate={
                  clicked
                    ? { scale: 1.07, y: -1 }
                    : idleActive && !happy && !reacting
                      ? { scaleY: [1, 1, 0.12, 1, 1] }
                      : { scaleY: 1 }
                }
                transition={
                  clicked
                    ? { duration: 0.25 }
                    : idleActive && !happy && !reacting
                      ? {
                          duration: 6.4,
                          times: [0, 0.9, 0.94, 0.98, 1],
                          repeat: Infinity,
                          repeatDelay: 0.4,
                          ease: "easeInOut",
                          delay: 1.6 + index * 0.05,
                        }
                      : { duration: 0.15 }
                }
              >
                <circle cx={cx} cy={index === 0 ? 108 : 106} r={8.5} fill={p.eye} stroke={p.outline} strokeWidth={4.2} />
                <g transform={`translate(${clicked ? 1.4 : 0.8} ${index === 0 ? 109 : 107})`}>
                  <circle r={3.8} fill={p.pupil} />
                  <circle cx={-1.2} cy={-1.4} r={1.4} fill={p.light} />
                </g>
              </motion.g>
            ))}
          </motion.g>

          {/* happy closed crescent eyes */}
          <motion.g
            animate={{ opacity: happy && !clicked ? 1 : 0 }}
            transition={{ duration: 0.16 }}
          >
            <path d="M72 108 C 77 102 86 102 90 107" fill="none" stroke={p.outline} strokeWidth={4.2} strokeLinecap="round" />
            <path d="M98 106 C 103 100 111 101 115 106" fill="none" stroke={p.outline} strokeWidth={4.2} strokeLinecap="round" />
          </motion.g>

          {/* mouth */}
          {clicked ? (
            <ellipse cx={92} cy={126} rx={4.2} ry={5.2} fill={p.pupil} stroke={p.outline} strokeWidth={3} />
          ) : happy || reacting ? (
            <path d="M82 124 C 88 136 99 135 104 123" fill="none" stroke={p.outline} strokeWidth={4.2} strokeLinecap="round" />
          ) : (
            <path d="M84 126 Q 92 133 100 125" fill="none" stroke={p.outline} strokeWidth={4} strokeLinecap="round" />
          )}

          {/* catching star: falls, is held briefly, then released */}
          {clicked && (
            <motion.g
              key={seed}
              data-layer="caught-star"
              initial={
                reducedMotion
                  ? { opacity: 0, scale: 0.7, x: 0, y: 0, rotate: 0 }
                  : { opacity: 0, scale: 0.5, x: 24, y: -90, rotate: 0 }
              }
              animate={
                reducedMotion
                  ? { opacity: [0, 1, 1, 0], scale: 0.9, x: 0, y: 0, rotate: 0 }
                  : {
                      opacity: [0, 1, 1, 1, 0],
                      y: [-100, 0, 0, 0, -78],
                      x: [26, 0, 0, 3, 18],
                      rotate: [0, 22, 22, 8, 34],
                      scale: [0.5, 1.05, 1, 1, 0.72],
                    }
              }
              transition={
                reducedMotion
                  ? { duration: 2.2, times: [0, 0.2, 0.7, 1], ease: "easeInOut" }
                  : { duration: 3.4, times: [0, 0.22, 0.56, 0.88, 1], ease: "easeInOut" }
              }
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <g transform="translate(136 84)">
                <path
                  d="M0 -13 L3.4 -4 L13 0 L3.4 4 L0 13 L-3.4 4 L-13 0 L-3.4 -4 Z"
                  fill={p.accent}
                  stroke={p.outline}
                  strokeWidth={3.2}
                  strokeLinejoin="round"
                />
                <circle cx={-4} cy={-6} r={2.2} fill={p.light} fillOpacity={0.8} />
              </g>
            </motion.g>
          )}

          <CharacterParticles
            kind="stars"
            active={hovered || clicked}
            burstKey={burstKey}
            cx={100}
            cy={92}
            count={6}
            spread={52}
            scale={0.95}
            loop={false}
          />
        </svg>
      </motion.div>

      <AnimatePresence>
        {message && (
          <HandwrittenSpeechBubble
            key="moon-message"
            className="bottom-[90%] right-[-8px]"
            tail="bottom-right"
            delay={0.5}
          >
            Tomorrow is another day.
          </HandwrittenSpeechBubble>
        )}
      </AnimatePresence>
    </div>
  );
}

function expandedWave(reducedMotion: boolean) {
  return reducedMotion ? -54 : [-62, -28, -68, -30, -62];
}
