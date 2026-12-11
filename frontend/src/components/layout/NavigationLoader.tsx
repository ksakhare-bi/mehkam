"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function NavigationLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [navigating, setNavigating] = useState(false);
  const [showPill, setShowPill] = useState(false);
  const [progress, setProgress] = useState(0);

  const showTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pillTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const trickleRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const safetyRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeRef = useRef(false);

  const clearTimers = () => {
    if (showTimerRef.current) clearTimeout(showTimerRef.current);
    if (pillTimerRef.current) clearTimeout(pillTimerRef.current);
    if (trickleRef.current) clearInterval(trickleRef.current);
    if (safetyRef.current) clearTimeout(safetyRef.current);
    if (hideRef.current) clearTimeout(hideRef.current);
  };

  const resetImmediate = () => {
    clearTimers();
    activeRef.current = false;
    setNavigating(false);
    setShowPill(false);
    setProgress(0);
  };

  const finishNavigation = () => {
    const wasVisible = activeRef.current;
    clearTimers();
    activeRef.current = false;
    setShowPill(false);

    if (!wasVisible) {
      setNavigating(false);
      setProgress(0);
      return;
    }

    setProgress(100);
    hideRef.current = setTimeout(() => {
      setNavigating(false);
      setProgress(0);
    }, 90);
  };

  useEffect(() => {
    const t = setTimeout(() => {
      finishNavigation();
    }, 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, searchParams]);

  useEffect(() => {
    const startNavigation = () => {
      clearTimers();
      activeRef.current = false;

      // Delay showing loader by 100ms so instant/prefetched transitions have zero flicker
      showTimerRef.current = setTimeout(() => {
        activeRef.current = true;
        setNavigating(true);
        setProgress(25);

        pillTimerRef.current = setTimeout(() => {
          setShowPill(true);
        }, 120);

        trickleRef.current = setInterval(() => {
          setProgress((prev) => {
            if (prev >= 88) return prev;
            const step = prev < 55 ? 8 : prev < 75 ? 4 : 1.5;
            return Math.min(88, prev + step);
          });
        }, 180);

        safetyRef.current = setTimeout(() => {
          resetImmediate();
        }, 6000);
      }, 100);
    };

    const handleClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:")
      ) {
        return;
      }

      try {
        const nextUrl = new URL(anchor.href, window.location.href);
        if (nextUrl.origin !== window.location.origin) return;
        if (
          nextUrl.pathname === window.location.pathname &&
          nextUrl.search === window.location.search
        ) {
          return;
        }
        startNavigation();
      } catch {
        // Ignore malformed URLs
      }
    };

    const handleInstantRestore = () => {
      resetImmediate();
    };

    document.addEventListener("click", handleClick, true);
    window.addEventListener("popstate", handleInstantRestore);
    window.addEventListener("pageshow", handleInstantRestore);
    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("popstate", handleInstantRestore);
      window.removeEventListener("pageshow", handleInstantRestore);
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!navigating) return null;

  return (
    <>
      {/* Top Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 z-[100] h-[3px] pointer-events-none bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-gold-light via-gold to-royal transition-all duration-100 ease-out shadow-[0_0_10px_rgba(177,139,88,0.65)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Subtle Loading Pill for slower transitions */}
      {showPill ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] pointer-events-none flex items-center gap-3 bg-cream/95 backdrop-blur-md border border-gold/50 px-5 py-2.5 rounded-full shadow-xl"
        >
          <span className="h-5 w-5 rounded-full border-2 border-gold/30 border-t-royal animate-spin" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-royal">
            MEHKAM LUXE · Loading
          </span>
        </div>
      ) : null}
    </>
  );
}
