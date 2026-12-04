"use client";

import gsap from "gsap";
import { type ReactNode, useEffect, useRef } from "react";

import { useCartDrawer } from "@/components/cart/context";
import { XIcon } from "@/components/ui/icon";

const ENTRANCE = { duration: 1.2, ease: "power3.out" };

export function BarMotion({ children, className }: { children: ReactNode; className: string }) {
  const nav = useRef<HTMLElement>(null);
  const { isOverlayOpen, menuOpen, setMenuOpen, setOverlayOpen } = useCartDrawer();
  // While the cart or menu card is open, the whole pill becomes one Close button.
  const closing = isOverlayOpen || menuOpen;

  // The bar rises in once.
  useEffect(() => {
    if (!playsEntrance()) return;
    // fromTo, not from: a repeated effect run (dev strict mode) would otherwise read the hidden start as the end.
    const tween = gsap.fromTo(
      nav.current,
      { opacity: 0, y: 120 },
      { opacity: 1, y: 0, ...ENTRANCE },
    );
    return () => {
      tween.kill();
    };
  }, []);

  return (
    <nav aria-label="Primary" className={className} data-closing={closing} ref={nav}>
      <button
        aria-label="Close"
        className="bar-round absolute inset-0 z-20 flex cursor-pointer items-center justify-center gap-2 bg-primary text-base font-semibold text-white opacity-0 blur-sm transition-[opacity,filter,scale] duration-300 ease-(--ease-out-soft) pointer-events-none active:scale-[0.98] data-[open=true]:pointer-events-auto data-[open=true]:opacity-100 data-[open=true]:blur-none motion-reduce:transition-none"
        data-open={closing}
        onClick={() => {
          setOverlayOpen(false);
          setMenuOpen(false);
        }}
        tabIndex={closing ? 0 : -1}
        type="button"
      >
        <XIcon className="size-5" />
        Close
      </button>
      {children}
    </nav>
  );
}

// The entrance plays only when the visit started on the home page.
function playsEntrance() {
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    document.documentElement.dataset.firstHome === "1"
  );
}

// The round search button rises in with the same motion as the bar.
export function BarRise({ children, className }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!playsEntrance()) return;
    const tween = gsap.fromTo(
      box.current,
      { opacity: 0, y: 120 },
      { opacity: 1, y: 0, ...ENTRANCE },
    );
    return () => {
      tween.kill();
    };
  }, []);
  return (
    <div className={className} ref={box}>
      {children}
    </div>
  );
}
