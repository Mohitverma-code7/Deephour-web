function readPublicUrl(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export const siteConfig = {
  name: "DeepHour",
  title: "DeepHour — Own Your Time. Find Your Focus.",
  description:
    "DeepHour is a calmer space to organize your tasks, build better focus habits, and make every hour count. Explore the Android app, its focus timer, local-first insights, and the technology behind it.",
  appVersion: "1.0.0",
  githubUrl: readPublicUrl(process.env.NEXT_PUBLIC_GITHUB_URL),
  downloadUrl: readPublicUrl(process.env.NEXT_PUBLIC_APP_DOWNLOAD_URL),
  githubProfileUrl: "https://github.com/Mohitverma-code7",
  privacyPolicyUrl: "https://github.com/Mohitverma-code7/deephour-privacy-policy",
} as const;

export type SiteConfig = typeof siteConfig;
