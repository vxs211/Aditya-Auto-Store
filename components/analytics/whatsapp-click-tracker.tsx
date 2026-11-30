"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

function pageContext(pathname: string) {
  const [first = "home", second = ""] = pathname.split("/").filter(Boolean);
  const pageType = first === "products" ? "product" : first;
  return { handle: second, pageType };
}

// One listener covers every wa.me link. It tags the message with a short Ref code so an enquiry in WhatsApp can be matched to the page that sent it.
export function WhatsAppClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="https://wa.me/"]');
      if (!link) return;

      const { handle, pageType } = pageContext(window.location.pathname);
      const location = link.id === "whatsapp-button" ? "floating" : pageType;
      const ref = `${location}-${handle}`.replace(/[^a-z0-9-]/gi, "").slice(0, 32).replace(/-+$/, "");

      const url = new URL(link.href);
      const text = url.searchParams.get("text") ?? "Hello, I have a question.";
      if (!/\(Ref [^)]*\)$/.test(text)) {
        url.searchParams.set("text", `${text} (Ref ${ref})`);
        link.href = url.toString();
      }

      const payload = { location, page_type: pageType, product_handle: handle, ref };
      track("whatsapp_click", payload);
      (window as { dataLayer?: object[] }).dataLayer?.push({ event: "whatsapp_click", ...payload });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
