"use client";

import { Popover } from "@base-ui/react/popover";
import { useRef, useState } from "react";

import { useCartDrawer } from "@/components/cart/context";
import {
  ArrowRIcon,
  MenuIcon as Menu,
  HouseIcon,
  MessageCircleIcon,
  MessageSquareTextIcon,
  PencilIcon,
  ShieldCheckIcon,
  TruckIcon,
  UserIcon,
  XIcon,
} from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { shopConfig } from "@/lib/config";

// Same destinations as the footer's Quick links and Help lists.
const LINKS = [
  { href: "/", icon: HouseIcon, title: "Home" },
  { href: "/about", icon: ShieldCheckIcon, title: "About us" },
  { href: "/faq", icon: MessageSquareTextIcon, title: "FAQ" },
  { href: "/guides", icon: PencilIcon, title: "Blog" },
  { href: "/contact", icon: MessageCircleIcon, title: "Contact us" },
  { href: "/track-order", icon: TruckIcon, title: "Track order" },
  ...(shopConfig.auth.isEnabled ? [{ href: "/account", icon: UserIcon, title: "My account" }] : []),
];

export function MobileMenu({
  label,
  triggerClassName,
}: {
  label?: string;
  triggerClassName: string;
}) {
  const { menuOpen: open, setMenuOpen: setOpen } = useCartDrawer();
  const close = () => setOpen(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const [originX, setOriginX] = useState<number>();
  // The popup is centred above the bar; scale it out of the button that was pressed.
  const onOpenChange = (next: boolean) => {
    if (next && trigger.current) {
      const rect = trigger.current.getBoundingClientRect();
      const width = Math.min(272, window.innerWidth - 32);
      setOriginX(rect.left + rect.width / 2 - (window.innerWidth - width) / 2);
    }
    setOpen(next);
  };
  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Trigger
        render={
          <button ref={trigger} type="button" className={triggerClassName}>
            {open ? <XIcon className="size-5" /> : <Menu className="size-5" />}
            <span className={label ? undefined : "sr-only"}>
              {open ? "Close" : (label ?? "Menu")}
            </span>
          </button>
        }
      />
      <Popover.Portal>
        <Popover.Backdrop className="fixed inset-0 z-40 bg-black/30 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Popover.Positioner
          align="end"
          side="top"
          sideOffset={8}
          className="z-40 !fixed !top-auto !bottom-[calc(5rem+env(safe-area-inset-bottom,0px))] !left-1/2 ![transform:translateX(-50%)]"
        >
          <Popover.Popup
            style={{
              transformOrigin: originX === undefined ? "bottom right" : `${originX}px 100%`,
            }}
            className="w-[min(17rem,calc(100vw-2rem))] max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-3xl bg-background font-sans shadow-xl transition-all duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] data-starting-style:translate-y-6 data-starting-style:scale-x-75 data-starting-style:scale-y-0 data-starting-style:opacity-0 data-ending-style:translate-y-6 data-ending-style:scale-x-75 data-ending-style:scale-y-0 data-ending-style:opacity-0 motion-reduce:transition-none [&_h3]:font-sans"
          >
            <div className="grid gap-1 px-5 pt-5 pb-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-black/55 uppercase">
                Aditya Auto
              </p>
              <Popover.Title className="font-sans text-lg font-semibold">
                Menu
              </Popover.Title>
                          </div>
            <nav aria-label="Site" className="grid gap-1 px-3 pb-3">
              {LINKS.map(({ href, icon: Icon, title }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={close}
                  className="flex min-h-12 items-center gap-3 rounded-2xl bg-white p-2 transition-colors hover:bg-[#fff1e8]"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#fff1e8] text-primary">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span className="flex-1 text-sm font-semibold">{title}</span>
                  <ArrowRIcon aria-hidden className="size-4 text-muted-foreground" />
                </Link>
              ))}
            </nav>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
