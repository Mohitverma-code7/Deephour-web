import type { MouseEvent } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function getScrollBehavior(): ScrollBehavior {
  if (typeof window === "undefined") return "auto";
  return window.matchMedia(REDUCED_MOTION_QUERY).matches ? "auto" : "smooth";
}

export function isPlainLeftClick(event: MouseEvent<HTMLElement>): boolean {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

export function scrollToSection(href: string) {
  if (typeof window === "undefined") return;

  const id = href.startsWith("#") ? href.slice(1) : href;
  const behavior = getScrollBehavior();

  if (!id || id === "top") {
    window.scrollTo({ top: 0, left: 0, behavior });
    return;
  }

  document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
}

export function handleSectionLinkClick(
  event: MouseEvent<HTMLAnchorElement>,
  href: string,
) {
  if (!isPlainLeftClick(event)) return;
  event.preventDefault();
  scrollToSection(href);
}
