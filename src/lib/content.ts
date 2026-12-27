export type FeatureKey =
  | "timer"
  | "tasks"
  | "projects"
  | "schedule"
  | "insights"
  | "history"
  | "reflection";

export interface Feature {
  key: FeatureKey;
  index: string;
  name: string;
  description: string;
  note: string;
}

export interface ShowcaseScreen {
  key: "today" | "focus" | "schedule" | "insights";
  tab: string;
  index: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  points: string[];
}

export interface TechGroup {
  label: string;
  detail: string;
  tools: string[];
}

export const navigation = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
] as const;

export const heroCopy = {
  eyebrow: "A quieter way to focus",
  title: "Own your time. Find your focus.",
  description:
    "A calmer space to organize your tasks, build better focus habits, and make every hour count.",
  primaryCta: "Explore DeepHour",
  githubCta: "View on GitHub",
  githubUnavailableCta: "Source coming soon",
};

export const productPrinciples = [
  {
    index: "01",
    title: "Plan with intention",
    text: "Capture the task, shape the day, and connect the work to the projects that matter.",
  },
  {
    index: "02",
    title: "Protect the hour",
    text: "Start a timestamp-accurate session and let everything else wait its turn.",
  },
  {
    index: "03",
    title: "Notice what works",
    text: "Review real sessions and short reflections to make the next block a little better.",
  },
] as const;

export const features: Feature[] = [
  {
    key: "timer",
    index: "01",
    name: "Focus Timer",
    description:
      "Protect your attention with a timestamp-based timer that stays accurate even if you leave the app.",
    note: "15–90 minute presets",
  },
  {
    key: "tasks",
    index: "02",
    name: "Task Management",
    description:
      "Capture what matters, set a priority and due date, then work through your list one clear task at a time.",
    note: "Priority, due date & notes",
  },
  {
    key: "projects",
    index: "03",
    name: "Project Organization",
    description:
      "Group related tasks into projects, track completion, and see where your focus is really going.",
    note: "Progress at a glance",
  },
  {
    key: "schedule",
    index: "04",
    name: "Daily Schedule",
    description:
      "See the week at a glance and give tasks a time, so your day has shape instead of loose ends.",
    note: "Week strip & daily agenda",
  },
  {
    key: "history",
    index: "05",
    name: "Session History",
    description:
      "Every saved block stays within reach, with its task, duration, and how the session ended.",
    note: "Completed & cancelled views",
  },
  {
    key: "insights",
    index: "06",
    name: "Productivity Insights",
    description:
      "Turn saved sessions into useful patterns: focus time, session averages, completion rate, best days, and time trends.",
    note: "Computed from real sessions",
  },
  {
    key: "reflection",
    index: "07",
    name: "Reflection",
    description:
      "Close the loop with a quick check-in on how focused you felt and what you accomplished.",
    note: "A 1–5 focus check-in",
  },
];

export const showcaseScreens: ShowcaseScreen[] = [
  {
    key: "today",
    tab: "Today",
    index: "01",
    title: "See the day clearly.",
    description:
      "Focused time, today’s goal, active tasks, and your current streak share one calm view — so you always know what deserves the next hour.",
    image: "/screens/home.png",
    alt: "DeepHour dashboard on Android, showing focused time, daily goal, streak, and today’s tasks.",
    points: [
      "Daily focus goal with live progress",
      "Today’s tasks and what comes next",
      "Current streak and weekly focus time",
    ],
  },
  {
    key: "focus",
    tab: "Focus",
    index: "02",
    title: "Settle into one thing.",
    description:
      "Choose a duration, link a task, and let a timestamp-based timer hold the space. Pause when you need to, or end early and keep an honest record.",
    image: "/screens/focus.png",
    alt: "DeepHour focus timer running a 25-minute session linked to the task Read notes on deep work.",
    points: [
      "15 to 90 minute sessions, adjustable in 5-minute steps",
      "Pause, resume, or end early with an honest record",
      "Keeps time accurately even when you leave the app",
    ],
  },
  {
    key: "schedule",
    tab: "Schedule",
    index: "03",
    title: "Give the day a shape.",
    description:
      "A clean week strip and an ordered daily agenda turn a loose list into a day you can move through with intention.",
    image: "/screens/schedule.png",
    alt: "DeepHour schedule showing a weekly strip and four tasks planned for Sunday, December 27.",
    points: [
      "Week-at-a-glance with a clear today marker",
      "Tasks sorted into a daily agenda",
      "Optional due times for a more natural rhythm",
    ],
  },
  {
    key: "insights",
    tab: "Insights",
    index: "04",
    title: "Learn from your focus.",
    description:
      "Every saved session feeds a clear record of where your attention went, how consistent you have been, and what to try next.",
    image: "/screens/insights.png",
    alt: "DeepHour insights screen showing total focus time, session count, average session, completion rate, best day, and a focus-over-time chart.",
    points: [
      "Total focus time, sessions, and average session",
      "Completion rate, best day, and focus over time",
      "Switch between 7D, 30D, 90D, and 1Y views",
    ],
  },
];

export const focusSteps = [
  {
    index: "01",
    title: "Choose one thing",
    text: "Pick a task or name the session. A single clear intention is enough to begin.",
  },
  {
    index: "02",
    title: "Protect the block",
    text: "Set 15 to 90 minutes and start. The timestamp-based timer keeps time even if you switch away.",
  },
  {
    index: "03",
    title: "Make it useful",
    text: "End on time — or end early and keep the honest record. Completed sessions build your streak and goal.",
  },
] as const;

export const techGroups: TechGroup[] = [
  {
    label: "Interface",
    detail: "Native Android experience with file-based navigation and fluid motion.",
    tools: [
      "Expo SDK 57.0.28",
      "React Native 0.86.3",
      "React 19.2.3",
      "Expo Router 57.0.26",
      "Reanimated 4.5.1",
    ],
  },
  {
    label: "Language & state",
    detail: "Typed end to end, with a small, predictable client state layer.",
    tools: ["TypeScript 6.0.3", "Zustand 5.0.15"],
  },
  {
    label: "Local-first data",
    detail: "Your tasks, sessions, reflections, and preferences stay on your device.",
    tools: ["SQLite · expo-sqlite 57.0.4", "JSON & CSV export", "No account needed"],
  },
  {
    label: "Focus & feel",
    detail: "The small details that help a session begin and a habit take shape.",
    tools: [
      "Local notifications 57.0.22",
      "Haptic feedback",
      "Keep Awake 57.0.2",
      "Expo Sharing 57.0.23",
    ],
  },
];

export const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Product", href: "#product" },
      { label: "Features", href: "#features" },
      { label: "App showcase", href: "#showcase" },
      { label: "About the build", href: "#about" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "GitHub section", href: "#github" },
      { label: "GitHub profile", href: "https://github.com/Mohitverma-code7", external: true },
      {
        label: "Privacy policy",
        href: "https://github.com/Mohitverma-code7/deephour-privacy-policy",
        external: true,
      },
    ],
  },
] as const;
