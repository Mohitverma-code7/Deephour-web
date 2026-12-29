"use client";

import { AnimatePresence, motion, type TargetAndTransition } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import {
  useCharacterController,
  useCharacterEvent,
} from "@/components/landing/mascots/character-animation-controller";
import { HandwrittenSpeechBubble } from "@/components/landing/mascots/handwritten-speech-bubble";
import { mascotPalettes } from "@/components/landing/mascots/mascot-shell";

interface FocusCharacterProps {
  className?: string;
}

/** FocusCharacter: focus on one thing. */
export function FocusCharacter({ className }: FocusCharacterProps) {
  const p = mascotPalettes.light;
  const { inView, tabVisible, reducedMotion, setCharacterBusy } = useCharacterController();
  const idleActive = inView && tabVisible && !reducedMotion;

  const [hovered, setHovered] = useState(false);
  const [message, setMessage] = useState(false);
  const [messageSeq, setMessageSeq] = useState(0);
  const [curious, setCurious] = useState(false);
  const [curiositySeq, setCuriositySeq] = useState(0);

  const calm = hovered || message;

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(false), 3400);
    return () => window.clearTimeout(timer);
  }, [message, messageSeq]);

  useEffect(() => {
    if (curiositySeq === 0) return;
    setCurious(true);
    const timer = window.setTimeout(() => setCurious(false), 1700);
    return () => window.clearTimeout(timer);
  }, [curiositySeq]);

  useEffect(() => {
    setCharacterBusy("focus", hovered || message || curious);
    return () => setCharacterBusy("focus", false);
  }, [hovered, message, curious, setCharacterBusy]);

  useCharacterEvent("sleepyhead-run", () => {
    setCuriositySeq((seq) => seq + 1);
  });

  function activate() {
    setMessage(true);
    setMessageSeq((seq) => seq + 1);
  }

  const wrapperAnimate: TargetAndTransition = calm
    ? reducedMotion
      ? { y: 0, rotate: 0 }
      : {
          y: [0, -6, 0],
          rotate: [0, 1.4, 0, -1.4, 0],
          transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }
    : curious
      ? reducedMotion
        ? { y: 0, rotate: 0 }
        : {
            y: 0,
            rotate: 3,
            transition: { type: "spring", stiffness: 220, damping: 18 },
          }
      : {
          y: idleActive ? [0, -2.2, 0] : 0,
          rotate: 0,
          transition: idleActive
            ? { duration: 3.9, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.25 },
        };

  const ringAnimate: TargetAndTransition = calm
    ? reducedMotion
      ? { opacity: 0.55, scale: 1 }
      : {
          opacity: [0.55, 0.2, 0.55],
          scale: [1, 1.13, 1],
          transition: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
        }
    : { opacity: 0, scale: 0.9, transition: { duration: 0.25 } };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Focus, the patient clock orb. Press for a quiet reminder."
      data-focus-state={message ? "message" : hovered ? "meditating" : curious ? "curious" : "idle"}
      className={cn(
        "relative block shrink-0 cursor-pointer touch-manipulation select-none rounded-full outline-offset-4",
        className,
      )}
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        setHovered(true);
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
        className="absolute bottom-[5%] left-1/2 h-2 w-[46%] -translate-x-1/2 rounded-full bg-ink/12 blur-[1px]"
        animate={{ scaleX: calm ? 0.74 : 1, opacity: calm ? 0.06 : 0.13 }}
        transition={{ duration: 0.35 }}
      />
      <motion.div animate={wrapperAnimate} className="relative h-full w-full">
        <svg
          viewBox="0 0 200 200"
          className="block h-full w-full overflow-visible"
          aria-hidden="true"
          focusable="false"
        >
          {/* breathing ring that appears in meditation */}
          <motion.g
            style={{ transformBox: "view-box", transformOrigin: "100px 112px" }}
            animate={ringAnimate}
          >
            <circle
              cx={100}
              cy={112}
              r={74}
              fill="none"
              stroke={p.sage}
              strokeWidth={2.4}
              strokeDasharray="2 8"
              strokeLinecap="round"
            />
          </motion.g>

          {/* slowly turning tick ring */}
          <motion.g
            style={{ transformBox: "view-box", transformOrigin: "100px 110px" }}
            animate={
              idleActive
                ? {
                    rotate: [0, 360],
                    transition: {
                      duration: calm ? 30 : 18,
                      repeat: Infinity,
                      ease: "linear",
                    },
                  }
                : { rotate: 0 }
            }
          >
            <circle
              cx={100}
              cy={110}
              r={64}
              fill="none"
              stroke={p.soft}
              strokeWidth={3}
              strokeDasharray="2 10"
              strokeLinecap="round"
            />
            <circle cx={100} cy={46} r={6} fill={p.accent} stroke={p.outline} strokeWidth={3.5} />
          </motion.g>

          {/* normal standing legs */}
          <motion.g
            animate={{ opacity: calm ? 0 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.g
              style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}
              animate={idleActive ? { rotate: [-3, 3, -3], transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" } } : { rotate: 0 }}
            >
              <path d="M88 154 C 86 166 88 174 84 180" fill="none" stroke={p.outline} strokeWidth={6} strokeLinecap="round" />
              <ellipse cx={80} cy={182} rx={8} ry={5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
            </motion.g>
            <motion.g
              style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}
              animate={idleActive ? { rotate: [3, -3, 3], transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" } } : { rotate: 0 }}
            >
              <path d="M112 154 C 114 166 112 174 117 180" fill="none" stroke={p.outline} strokeWidth={6} strokeLinecap="round" />
              <ellipse cx={121} cy={182} rx={8} ry={5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
            </motion.g>
          </motion.g>

          {/* cross-legged meditation base */}
          <motion.g
            data-layer="crossed-legs"
            animate={{ opacity: calm ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ellipse cx={100} cy={171} rx={44} ry={13} fill={p.body} stroke={p.outline} strokeWidth={5} />
            <ellipse cx={77} cy={176} rx={11} ry={5.8} fill={p.accent} stroke={p.outline} strokeWidth={4} />
            <ellipse cx={123} cy={176} rx={11} ry={5.8} fill={p.accent} stroke={p.outline} strokeWidth={4} />
            <path d="M100 159 C 93 165 88 170 84 176 M100 159 C 107 165 112 170 116 176" fill="none" stroke={p.outline} strokeOpacity={0.35} strokeWidth={3} strokeLinecap="round" />
          </motion.g>

          {/* normal arms */}
          <motion.g
            animate={{ opacity: calm ? 0 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.g
              style={{ transformBox: "fill-box", transformOrigin: "92% 25%" }}
              animate={
                curious
                  ? { rotate: 30, transition: { type: "spring", stiffness: 240, damping: 16 } }
                  : idleActive
                    ? { rotate: [-4, 6, -4], transition: { duration: 3.4, repeat: Infinity, ease: "easeInOut" } }
                    : { rotate: 0 }
              }
            >
              <path d="M58 121 C 44 124 34 116 30 104" fill="none" stroke={p.outline} strokeWidth={6} strokeLinecap="round" />
            </motion.g>
            <motion.g
              style={{ transformBox: "fill-box", transformOrigin: "8% 25%" }}
              animate={
                curious
                  ? { rotate: -24, transition: { type: "spring", stiffness: 240, damping: 16 } }
                  : idleActive
                    ? { rotate: [4, -6, 4], transition: { duration: 3.4, repeat: Infinity, ease: "easeInOut" } }
                    : { rotate: 0 }
              }
            >
              <path d="M142 121 C 156 124 166 116 170 104" fill="none" stroke={p.outline} strokeWidth={6} strokeLinecap="round" />
            </motion.g>
          </motion.g>

          {/* body */}
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
            animate={
              calm
                ? {
                    scaleY: idleActive && !reducedMotion ? [1, 1.025, 1] : 1,
                    transition: { duration: 4.2, repeat: idleActive && !reducedMotion ? Infinity : 0, ease: "easeInOut" },
                  }
                : idleActive
                  ? {
                      scaleY: [1, 1.014, 1],
                      transition: { duration: 4.6, repeat: Infinity, ease: "easeInOut" },
                    }
                  : { scaleY: 1 }
            }
          >
            <path
              d="M100 63 C 127 61 147 82 146 110 C 147 138 126 158 100 158 C 72 159 53 138 54 110 C 54 82 74 64 100 63 Z"
              fill={p.body}
              stroke={p.outline}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            {/* dial mark on the chest */}
            <circle
              cx={100}
              cy={141}
              r={9}
              fill="none"
              stroke={p.light}
              strokeOpacity={calm ? 0.3 : 0.5}
              strokeWidth={3}
              strokeDasharray="1 5"
            />
            <path
              d="M100 141 L 102 136"
              stroke={p.light}
              strokeOpacity={0.8}
              strokeWidth={3}
              strokeLinecap="round"
            />
          </motion.g>

          {/* folded meditation arms */}
          <motion.g
            data-layer="folded-arms"
            animate={{ opacity: calm ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <path d="M64 121 C 74 137 88 146 97 148" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
            <path d="M64 121 C 74 137 88 146 97 148" fill="none" stroke={p.body} strokeWidth={4.8} strokeLinecap="round" />
            <path d="M136 121 C 126 137 112 146 103 148" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
            <path d="M136 121 C 126 137 112 146 103 148" fill="none" stroke={p.body} strokeWidth={4.8} strokeLinecap="round" />
            <circle cx={100} cy={149} r={6.5} fill={p.accent} stroke={p.outline} strokeWidth={3.4} />
          </motion.g>

          {/* idle eyes with blink */}
          <motion.g
            animate={{ opacity: calm || curious ? 0 : 1 }}
            transition={{ duration: 0.16 }}
          >
            {[85, 115].map((cx) => (
              <motion.g
                key={cx}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                animate={
                  idleActive && !calm && !curious
                    ? { scaleY: [1, 1, 0.12, 1, 1] }
                    : { scaleY: 1 }
                }
                transition={
                  idleActive && !calm && !curious
                    ? {
                        duration: 5.4,
                        times: [0, 0.9, 0.94, 0.98, 1],
                        repeat: Infinity,
                        repeatDelay: 0.45,
                        ease: "easeInOut",
                        delay: 0.8,
                      }
                    : { duration: 0.15 }
                }
              >
                <circle cx={cx} cy={99} r={10} fill={p.eye} stroke={p.outline} strokeWidth={4.2} />
                <circle cx={cx + 1.3} cy={100} r={4.2} fill={p.pupil} />
                <circle cx={cx - 0.4} cy={98.2} r={1.6} fill={p.light} />
              </motion.g>
            ))}
          </motion.g>

          {/* closed meditating eyes */}
          <motion.g
            animate={{ opacity: calm ? 1 : 0 }}
            transition={{ duration: 0.16 }}
          >
            <path d="M76 99 C 81 105 90 105 95 98" fill="none" stroke={p.outline} strokeWidth={4.4} strokeLinecap="round" />
            <path d="M105 99 C 110 105 119 105 124 98" fill="none" stroke={p.outline} strokeWidth={4.4} strokeLinecap="round" />
          </motion.g>

          {/* one curious eye toward Sleepyhead */}
          <motion.g
            animate={{ opacity: curious && !calm ? 1 : 0 }}
            transition={{ duration: 0.16 }}
          >
            <path d="M76 99 C 81 105 90 105 95 98" fill="none" stroke={p.outline} strokeWidth={4.4} strokeLinecap="round" />
            <circle cx={117} cy={99} r={10} fill={p.eye} stroke={p.outline} strokeWidth={4.2} />
            <motion.g animate={{ x: curious ? [0, 2.6, 0] : 0 }} transition={{ duration: 0.6, ease: "easeInOut" }}>
              <circle cx={118} cy={100} r={4.4} fill={p.pupil} />
              <circle cx={116.6} cy={98.2} r={1.6} fill={p.light} />
            </motion.g>
          </motion.g>

          {/* mouth */}
          {!calm && !curious && (
            <path d="M91 118 Q 100 126 109 118" fill="none" stroke={p.outline} strokeWidth={4.5} strokeLinecap="round" />
          )}
          {calm && (
            <motion.path
              d="M90 118 Q 100 130 110 118"
              fill="none"
              stroke={p.outline}
              strokeWidth={4.4}
              strokeLinecap="round"
              animate={reducedMotion ? undefined : { scaleY: [1, 1.18, 1] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformBox: "fill-box", transformOrigin: "50% 20%" }}
            />
          )}
          {curious && !calm && (
            <ellipse cx={100} cy={121} rx={3.6} ry={4.4} fill={p.pupil} stroke={p.outline} strokeWidth={2.6} />
          )}
        </svg>
      </motion.div>

      <AnimatePresence>
        {message && (
          <HandwrittenSpeechBubble
            key="focus-message"
            className="bottom-[90%] right-[-8px]"
            tail="bottom-right"
          >
            One thing at a time.
          </HandwrittenSpeechBubble>
        )}
      </AnimatePresence>
    </div>
  );
}
