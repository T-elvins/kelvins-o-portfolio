"use client";
import { useEffect } from "react";
import { track } from "@/lib/track";

/** Records every WhatsApp, email and phone link click on the site. */
export default function ContactTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element).closest?.("a")?.getAttribute("href") ?? "";
      const channel = href.includes("wa.me") ? "whatsapp" : href.startsWith("mailto:") ? "email" : href.startsWith("tel:") ? "phone" : null;
      if (channel) track("contact_click", { channel, page: window.location.pathname });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
