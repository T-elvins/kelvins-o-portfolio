"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Clapperboard, FolderKanban, House, MessageCircle, Receipt } from "lucide-react";
import { config } from "@/data/config";
import { cn } from "@/lib/utils";

const TABS = [
  { label: "Home", href: "/", icon: House },
  { label: "Works", href: "/works", icon: FolderKanban },
  { label: "Reels", href: "/reels", icon: Clapperboard },
  { label: "Quote", href: "/#quote", icon: Receipt },
  { label: "Chat", href: `https://wa.me/${config.whatsapp}`, icon: MessageCircle },
];

/** Phone-style bottom tabs, shown on small screens only. */
export default function MobileTabBar() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="md:hidden fixed bottom-0 inset-x-0 z-[9990] border-t border-border bg-background/85 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]">
      <ul className="grid grid-cols-5">
        {TABS.map(({ label, href, icon: Icon }) => {
          const external = href.startsWith("http");
          const active = !external && !href.includes("#") && (href === "/" ? pathname === "/" : pathname.startsWith(href));
          return (
            <li key={label}>
              <Link
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-current={active ? "page" : undefined}
                className={cn("relative flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium", active ? "text-foreground" : "text-muted-foreground")}
              >
                {active && <motion.span layoutId="tab-pill" className="absolute top-0 h-0.5 w-8 rounded-full bg-foreground" />}
                <Icon className="w-5 h-5" aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
