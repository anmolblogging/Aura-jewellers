"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { smoothScroll } from "./EffectsLayer";

/*
 * Page turns as on Ruhani Sethia's site: the next page opens inside a circle
 * that grows from the bottom centre of the screen, slowly at first and then
 * all at once, over a still page. Opening a piece, closing it and the
 * browser's own back and forward buttons all turn the page the same way.
 * Uses the View Transitions API; where it is missing, or motion is reduced,
 * pages simply change.
 */

let waiters: (() => void)[] = [];
let shownPath: string | null = null;
/* Where to put the new page before it is revealed: its top, or the section a link names */
let pendingScroll: (() => void) | null = null;

const scrollFor = (href: string) => () => {
  const id = href.split("#")[1];
  const el = id ? document.getElementById(id) : null;
  // Respect the section's scroll-margin, so it lands below the sticky header
  const y = el ? el.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(el).scrollMarginTop || "0") : 0;
  // Lenis keeps its own scroll target: if it is still easing from the last
  // wheel turn, it would carry the new page back to the old offset (on a
  // shorter page, the footer). Reset it along with the window.
  smoothScroll?.scrollTo(y, { immediate: true, force: true });
  window.scrollTo(0, y);
};

const untilRouteChanges = () =>
  new Promise<void>((resolve) => {
    waiters.push(resolve);
    setTimeout(resolve, 3000); // never hold the old page for long
  });

const canTurn = () =>
  typeof document !== "undefined" &&
  "startViewTransition" in document &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Run a change inside the circle transition; a route change is waited for until the new page is on screen. */
function turnPage(change: () => void, route = true) {
  const root = document.documentElement;
  // Radius that just reaches the top corners from the bottom centre
  root.style.setProperty("--vt-r", `${Math.ceil(Math.hypot(window.innerWidth / 2, window.innerHeight)) + 2}px`);
  root.dataset.vt = "turn";
  const t = document.startViewTransition(() => {
    change();
    return route ? untilRouteChanges() : undefined;
  });
  t.finished.finally(() => delete root.dataset.vt);
}

/**
 * Mounted once in the layout. Tells a waiting transition the new route is on
 * screen, and turns the page for the browser's back and forward buttons.
 */
export function RouteSignal() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    shownPath = pathname;
    pendingScroll?.();
    pendingScroll = null;
    const ready = waiters;
    waiters = [];
    ready.forEach((fn) => fn());
  }, [pathname]);

  useEffect(() => {
    let replaying = false;
    // Capture listeners on window run before the router's own, so the old
    // page can be held while the transition starts, then the event replayed.
    const onPop = (e: PopStateEvent) => {
      if (replaying || !canTurn() || location.pathname === shownPath) return;
      e.stopImmediatePropagation();
      const state = e.state;
      turnPage(() => {
        replaying = true;
        window.dispatchEvent(new PopStateEvent("popstate", { state }));
        replaying = false;
      });
    };
    window.addEventListener("popstate", onPop, { capture: true });
    return () => window.removeEventListener("popstate", onPop, { capture: true });
  }, []);

  return null;
}

const RETURN_KEY = "ambar:return";

/** Move within the page already shown: scroll to the section and record it in the address bar. */
function jumpWithin(href: string) {
  scrollFor(href)();
  const url = href.startsWith("/") ? href : location.pathname + href;
  if (url !== location.pathname + location.hash) {
    history.pushState(history.state, "", url);
    // pushState fires no hashchange; sections such as the showroom filter listen for it
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }
}

export function useCircleNavigate() {
  const router = useRouter();
  // Opening, closing and every link in the header and footer turn the page the
  // same way, as on Ruhani's site, even when the link only moves down this page.
  return (href: string) => {
    if ((href.split("#")[0] || location.pathname) === location.pathname) {
      if (canTurn()) turnPage(() => jumpWithin(href), false);
      else jumpWithin(href);
      return;
    }
    if (!canTurn()) {
      pendingScroll = scrollFor(href);
      router.push(href, { scroll: false });
      return;
    }
    pendingScroll = scrollFor(href);
    turnPage(() => router.push(href, { scroll: false }));
  };
}

const plainClick = (e: React.MouseEvent) => !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0);

export function CircleLink({
  href,
  className,
  children,
  returnTo,
  onTurn,
  ...rest
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  /** Where the piece page's "back" link should return to */
  returnTo?: string;
  /** Called on click, before the page turns (e.g. to close a menu) */
  onTurn?: () => void;
} & Omit<React.ComponentProps<typeof Link>, "href" | "onClick">) {
  const navigate = useCircleNavigate();
  return (
    <Link
      href={href}
      className={className}
      onClick={(e) => {
        onTurn?.();
        // New tab, new window and the like: leave to the browser
        if (!plainClick(e)) return;
        e.preventDefault();
        if (returnTo) sessionStorage.setItem(RETURN_KEY, JSON.stringify({ page: href.split("#")[0], to: returnTo }));
        navigate(href);
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}

/**
 * On a piece page opened from a section that set `returnTo`: a link back to
 * that section. Renders nothing otherwise.
 */
export function CloseLink({ className, children }: { className?: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const navigate = useCircleNavigate();
  const [to, setTo] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(RETURN_KEY) ?? "null");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is only readable in the browser
      setTo(saved?.page === pathname ? saved.to : null);
    } catch {
      setTo(null);
    }
  }, [pathname]);

  if (!to) return null;
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        if (!plainClick(e)) return;
        e.preventDefault();
        sessionStorage.removeItem(RETURN_KEY);
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}
