"use client";

import type { ReactNode } from "react";

interface ActionBarProps {
  children?: ReactNode;
}

export function ActionBar({ children }: ActionBarProps) {
  if (!children) return null;

  return (
    <div id="action-bar" className="fixed right-3 bottom-[calc(7.75rem+env(safe-area-inset-bottom,0px))] z-40 lg:right-5 lg:bottom-22 flex items-center">
      {children}
    </div>
  );
}
