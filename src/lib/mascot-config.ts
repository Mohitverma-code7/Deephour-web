export type MascotId =
  | "explorer"
  | "sleepyhead"
  | "fisherman"
  | "dreamer"
  | "thinker"
  | "climber"
  | "skater"
  | "shyCompanion";

export interface MascotBehaviour {
  /** Master switch for the character. */
  enabled: boolean;
  /** Animation speed multiplier. 1 is the designed pace. */
  speed: number;
  /** Multiplier for optional, infrequent reactions. 0 turns them off. */
  interaction: number;
  /** How the character behaves on small screens. */
  mobile: "show" | "simplify" | "hide";
  /** What to show when the visitor asked for reduced motion. */
  reducedMotion: "static" | "minimal" | "hide";
  /** Colour tone matched to the section background. */
  tone: "light" | "dark";
  /** Where the character lives on the page. */
  placement: string;
}

export const mascotConfig: Record<MascotId, MascotBehaviour> = {
  explorer: {
    enabled: true,
    speed: 1,
    interaction: 1,
    mobile: "simplify",
    reducedMotion: "static",
    tone: "light",
    placement: "hero",
  },
  sleepyhead: {
    enabled: true,
    speed: 1,
    interaction: 0.6,
    mobile: "simplify",
    reducedMotion: "static",
    tone: "light",
    placement: "approach-bottom-edge",
  },
  fisherman: {
    enabled: false,
    speed: 1,
    interaction: 0.5,
    mobile: "hide",
    reducedMotion: "static",
    tone: "light",
    placement: "section-edge",
  },
  dreamer: {
    enabled: true,
    speed: 1,
    interaction: 0.5,
    mobile: "hide",
    reducedMotion: "static",
    tone: "dark",
    placement: "quiet-whitespace",
  },
  thinker: {
    enabled: false,
    speed: 1,
    interaction: 0.5,
    mobile: "hide",
    reducedMotion: "static",
    tone: "light",
    placement: "about-or-faq",
  },
  climber: {
    enabled: false,
    speed: 1,
    interaction: 0.5,
    mobile: "hide",
    reducedMotion: "static",
    tone: "light",
    placement: "section-top-edge",
  },
  skater: {
    enabled: false,
    speed: 1,
    interaction: 0.5,
    mobile: "hide",
    reducedMotion: "static",
    tone: "light",
    placement: "wide-bottom-edge",
  },
  shyCompanion: {
    enabled: true,
    speed: 1,
    interaction: 0.8,
    mobile: "hide",
    reducedMotion: "static",
    tone: "dark",
    placement: "footer-edge",
  },
};

export function getMascotConfig(id: MascotId): MascotBehaviour {
  return mascotConfig[id];
}

/** Tailwind visibility helper for the configured mobile behaviour. */
export function mobileClass(mobile: MascotBehaviour["mobile"]): string {
  return mobile === "hide" ? "hidden md:block" : "";
}
