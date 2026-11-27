"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const entryKey = "__warningScrollEntry";
const readyEvent = "warning-scroll-pane-ready";
const hasWarningPane = () => Boolean(document.querySelector('aside[aria-label="酒類廣告警語"]'));

// Next restores the root document, but the alcohol-warning pages scroll body.
// Keep their history positions separately; leave other pages and hash links to Next.
export function WarningScrollRestoration() {
  const pathname = usePathname();
  const current = useRef<string>();
  const currentPath = useRef(pathname);
  const positions = useRef(new Map<string, number>());
  const pending = useRef(false);
  const restoring = useRef<string>();
  const destination = useRef<{ path: string; top: number }>();

  useEffect(() => {
    const save = () => {
      if (current.current && hasWarningPane()) {
        positions.current.set(current.current, document.body.scrollTop);
      }
    };
    const scroll = () => { if (!pending.current) save(); };
    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      save();
      pending.current = true;
    };
    const pop = (event: PopStateEvent) => {
      if (location.pathname === currentPath.current) return;
      save();
      restoring.current = event.state?.[entryKey];
      pending.current = true;
    };
    const ready = (event: Event) => {
      const target = destination.current;
      if (target && (event as CustomEvent<string>).detail === target.path) {
        if (!location.hash) document.body.scrollTo({ top: target.top, behavior: "instant" });
        destination.current = undefined;
      }
    };
    window.addEventListener(readyEvent, ready);
    document.addEventListener("click", click, true);
    document.body.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("popstate", pop);
    return () => {
      window.removeEventListener(readyEvent, ready);
      document.removeEventListener("click", click, true);
      document.body.removeEventListener("scroll", scroll);
      window.removeEventListener("popstate", pop);
    };
  }, []);

  useLayoutEffect(() => {
    currentPath.current = pathname;
    const restoredKey = restoring.current;
    const key = restoredKey ?? crypto.randomUUID();
    current.current = key;
    history.replaceState({ ...history.state, [entryKey]: key }, "");
    const top = restoredKey ? positions.current.get(restoredKey) ?? 0 : 0;
    destination.current = { path: pathname, top };
    if (hasWarningPane() && !location.hash) {
      document.body.scrollTo({ top, behavior: "instant" });
    }
    restoring.current = undefined;
    pending.current = false;
  }, [pathname]);

  return null;
}

// Route state can update before streamed page content commits. Signal from the
// actual pane as well, so its scroll reset never depends on network/cache timing.
export function WarningScrollReady() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    window.dispatchEvent(new CustomEvent(readyEvent, { detail: pathname }));
  }, [pathname]);
  return null;
}
