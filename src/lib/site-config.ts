function readPublicUrl(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

const releaseUrl =
  "https://github.com/Mohitverma-code7/Deephour-web/releases/tag/v1.0.0";

export const siteConfig = {
  name: "DeepHour",
  title: "DeepHour — Make Time for What Matters.",
  description:
    "DeepHour is a calmer space to organize your tasks, protect your focus, and make every hour count. A local-first Android app built around attention, not noise.",
  appVersion: "1.0.0",
  githubUrl: readPublicUrl(process.env.NEXT_PUBLIC_GITHUB_URL),
  releaseUrl,
  downloadUrl: readPublicUrl(process.env.NEXT_PUBLIC_APP_DOWNLOAD_URL) ?? releaseUrl,
  githubProfileUrl: "https://github.com/Mohitverma-code7",
  privacyPolicyUrl: "https://github.com/Mohitverma-code7/deephour-privacy-policy",
} as const;

export type SiteConfig = typeof siteConfig;
