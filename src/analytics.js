import analyticsConfig from "../config/analytics.json";

function clickDestination(element) {
  if (!(element instanceof HTMLAnchorElement)) return "";
  const target = new URL(element.href, window.location.href);
  if (target.protocol === "mailto:") return "email";
  return target.origin === window.location.origin ? target.pathname : target.hostname;
}

function clickSection(element) {
  const section = element.closest("section[id]");
  if (section) return section.id;
  if (element.closest("header")) return "header";
  if (element.closest("footer")) return "footer";
  if (element.closest(".left-hero")) return "hero";
  if (element.closest("dialog")) return "dialog";
  return "site";
}

function trackClick(event) {
  if (!(event.target instanceof Element)) return;
  const element = event.target.closest("a, button");
  if (!element || element.disabled || element.getAttribute("aria-disabled") === "true") return;

  const label = [
    element.getAttribute("aria-label"),
    element.getAttribute("title"),
    element.textContent,
    element.querySelector("img")?.alt,
  ].map(value => value?.replace(/\s+/g, " ").trim()).find(Boolean);

  if (!label || typeof window.umami?.track !== "function") return;
  const destination = clickDestination(element);
  window.umami.track("Page click", {
    label: label.slice(0, 80),
    control: element instanceof HTMLAnchorElement ? "link" : "button",
    section: clickSection(element),
    ...(destination ? { destination } : {}),
  });
}

export function initializeAnalytics() {
  const doNotTrack = navigator.doNotTrack === "1" || window.doNotTrack === "1";
  if (!analyticsConfig.websiteId || import.meta.env.DEV || doNotTrack) return;

  const script = document.createElement("script");
  script.src = "https://cloud.umami.is/script.js";
  script.defer = true;
  script.dataset.websiteId = analyticsConfig.websiteId;
  script.addEventListener("load", () => document.addEventListener("click", trackClick, true), { once: true });
  document.head.appendChild(script);
}
