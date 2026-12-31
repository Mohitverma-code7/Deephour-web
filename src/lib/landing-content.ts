export const navLinks = [
  { label: "Approach", href: "#approach" },
  { label: "Questions", href: "#faq" },
] as const;

export const marqueeWords = [
  "Focus",
  "Clarity",
  "Intention",
  "Balance",
  "Simplicity",
] as const;

export type FeatureKey = "organization" | "focus" | "progress" | "intentional";

export interface FeatureStory {
  index: string;
  key: FeatureKey;
  label: string;
  title: string;
  text: string;
}

export const featureStories: FeatureStory[] = [
  {
    index: "01",
    key: "organization",
    label: "Organization",
    title: "A place for every thread.",
    text: "Group tasks into projects and keep the next step in view. A clear list leaves room for clear thinking.",
  },
  {
    index: "02",
    key: "focus",
    label: "Focus",
    title: "One thing at a time.",
    text: "Start a single session with a timer that stays honest, even when you step away. Everything else can wait its turn.",
  },
  {
    index: "03",
    key: "progress",
    label: "Progress",
    title: "Small steps, made visible.",
    text: "Finished sessions settle into a simple record. Notice where your attention went, and what helped it settle.",
  },
  {
    index: "04",
    key: "intentional",
    label: "Intentional living",
    title: "Room for a slower rhythm.",
    text: "No noise to keep up with and no streaks to chase. DeepHour makes room for the work, and for the life around it.",
  },
];

export interface Principle {
  index: string;
  title: string;
  text: string;
}

export const principles: Principle[] = [
  {
    index: "01",
    title: "Plan with intention.",
    text: "Choose what matters before the day fills itself. A short list, a clear order, one honest priority.",
  },
  {
    index: "02",
    title: "Focus on one thing.",
    text: "Start a single session and let the timer hold the space. One task, one hour, one quiet mind.",
  },
  {
    index: "03",
    title: "Reflect and grow.",
    text: "Close the hour with a quick check-in. Keep what worked, and let the next block be a little calmer.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "What is DeepHour?",
    answer:
      "DeepHour is a calm, local-first Android app for planning tasks, focusing on one thing at a time, and reflecting on finished work.",
  },
  {
    question: "Which platforms does DeepHour support?",
    answer:
      "DeepHour is available for Android. Use the Get DeepHour button to open the latest release on GitHub and download the APK.",
  },
  {
    question: "How does the focus timer work?",
    answer:
      "Choose a task or name the session, set a duration, and start. The timer keeps accurate time even if you leave the app.",
  },
  {
    question: "Does DeepHour need an account?",
    answer:
      "No. There is no account and no cloud. Your tasks, sessions, and reflections stay on your device.",
  },
  {
    question: "Can I track my progress?",
    answer:
      "Yes. Finished sessions build a simple record of where your focus went, plus short reflections that help you adjust.",
  },
  {
    question: "Where can I read the privacy policy?",
    answer:
      "The privacy policy is published on this site. You can open it from the footer or the link beside these questions.",
  },
];
