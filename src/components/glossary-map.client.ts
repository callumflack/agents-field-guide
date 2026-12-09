/**
 * GlossaryMap client enhancement — highlights the current alphabet letter
 * while scrolling and keeps the narrow horizontal strip centered on it.
 */

import { mount } from "@cloudflare/nimbus-docs/client";

const BOTTOM_EPSILON = 2;
const REVEAL_PADDING = 12;
const NAV_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
  "Spacebar",
]);

function initGlossaryMap(root: HTMLElement): () => void {
  const list = root.querySelector<HTMLElement>("[data-glossary-map-list]");
  const linkByLetter = new Map<string, HTMLAnchorElement>();
  root.querySelectorAll<HTMLAnchorElement>("[data-glossary-letter]").forEach((link) => {
    const letter = link.dataset.glossaryLetter;
    if (letter) linkByLetter.set(letter, link);
  });

  const headings = Array.from(
    document.querySelectorAll<HTMLElement>("article.docs-content h2[id]"),
  )
    .map((el) => ({
      el,
      slug: el.id,
      letter: el.textContent?.trim().match(/[A-Za-z]/)?.[0]?.toUpperCase() ?? "",
    }))
    .filter((h) => h.letter && linkByLetter.has(h.letter));

  if (headings.length === 0 || linkByLetter.size === 0) return () => {};

  let currentLetter: string | null = null;
  let currentLink: HTMLAnchorElement | null = null;
  let observedLetter = headings[0].letter;
  let atBottom = false;
  let pinnedLetter: string | null = null;
  let pinnedSlug: string | null = null;
  let pinnedEnteredViewport = false;

  function revealActiveLink(link: HTMLAnchorElement) {
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const listRect = list.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();

    if (linkRect.left < listRect.left + REVEAL_PADDING) {
      list.scrollLeft += linkRect.left - listRect.left - REVEAL_PADDING;
    } else if (linkRect.right > listRect.right - REVEAL_PADDING) {
      list.scrollLeft += linkRect.right - listRect.right + REVEAL_PADDING;
    }
  }

  function setActive(letter: string) {
    if (letter === currentLetter) return;
    currentLetter = letter;
    currentLink?.removeAttribute("aria-current");
    const nextLink = linkByLetter.get(letter) ?? null;
    nextLink?.setAttribute("aria-current", "location");
    currentLink = nextLink;
    if (nextLink) revealActiveLink(nextLink);
  }

  function getThreshold(): number {
    const header = document.querySelector<HTMLElement>("header");
    const headerHeight = header?.getBoundingClientRect().height ?? 56;
    const isStickyBar = getComputedStyle(root).position === "sticky";
    const barHeight = isStickyBar ? root.getBoundingClientRect().height : 0;
    return headerHeight + barHeight + 96;
  }

  function updateObservedLetter() {
    const threshold = getThreshold();
    let nextLetter = headings[0].letter;
    for (const heading of headings) {
      if (heading.el.getBoundingClientRect().top <= threshold) {
        nextLetter = heading.letter;
      } else {
        break;
      }
    }
    observedLetter = nextLetter;
  }

  function updateBottom() {
    const scrollEl = document.scrollingElement ?? document.documentElement;
    const maxScroll = scrollEl.scrollHeight - window.innerHeight;
    atBottom = maxScroll > BOTTOM_EPSILON && scrollEl.scrollTop >= maxScroll - BOTTOM_EPSILON;
  }

  function releaseStalePin() {
    if (!pinnedLetter || !pinnedSlug) return;
    const target = document.getElementById(pinnedSlug);
    if (!target) {
      pinnedLetter = null;
      pinnedSlug = null;
      pinnedEnteredViewport = false;
      return;
    }
    const rect = target.getBoundingClientRect();
    const inViewport = rect.bottom >= 0 && rect.top <= window.innerHeight;
    if (inViewport) {
      pinnedEnteredViewport = true;
      return;
    }
    if (pinnedEnteredViewport) {
      pinnedLetter = null;
      pinnedSlug = null;
      pinnedEnteredViewport = false;
    }
  }

  function resolve() {
    if (pinnedLetter) {
      setActive(pinnedLetter);
      return;
    }
    setActive(atBottom ? headings[headings.length - 1].letter : observedLetter);
  }

  const controller = new AbortController();
  const { signal } = controller;

  root.addEventListener(
    "click",
    (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>("[data-glossary-letter]");
      if (!link) return;
      const letter = link.dataset.glossaryLetter;
      const href = link.getAttribute("href");
      if (!letter || !href?.startsWith("#")) return;
      const slug = href.slice(1);
      pinnedLetter = letter;
      pinnedSlug = slug;
      const target = document.getElementById(slug);
      const rect = target?.getBoundingClientRect();
      pinnedEnteredViewport = !!rect && rect.bottom >= 0 && rect.top <= window.innerHeight;
      resolve();
    },
    { signal },
  );

  function releasePin() {
    if (!pinnedLetter) return;
    pinnedLetter = null;
    pinnedSlug = null;
    pinnedEnteredViewport = false;
    updateObservedLetter();
    updateBottom();
    resolve();
  }

  window.addEventListener("wheel", releasePin, { passive: true, signal });
  window.addEventListener("touchmove", releasePin, { passive: true, signal });
  window.addEventListener(
    "keydown",
    (e) => {
      if (NAV_KEYS.has(e.key)) releasePin();
    },
    { signal },
  );

  let ticking = false;
  function syncFromViewport() {
    updateObservedLetter();
    updateBottom();
    releaseStalePin();
    resolve();
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      syncFromViewport();
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true, signal });
  window.addEventListener("resize", syncFromViewport, { passive: true, signal });

  syncFromViewport();

  return () => {
    controller.abort();
  };
}

mount("[data-glossary-map]", initGlossaryMap);
