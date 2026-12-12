"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SmoothScroll from "@/components/smooth-scroll";
import projects from "@/data/projects";
import { cn } from "@/lib/utils";
import { WorkRow } from "@/components/works/work-row";
import { Reels } from "@/components/works/reels";

type Filter = "all" | "web" | "mobile";

function WorksPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(
    () => ({
      all: projects.length,
      web: projects.filter((p) => p.kind !== "mobile").length,
      mobile: projects.filter((p) => p.kind === "mobile" || p.kind === "both").length,
      live: projects.filter((p) => p.live && p.live !== "#").length,
    }),
    []
  );

  const visible = projects.filter((p) =>
    filter === "all" ? true : filter === "mobile" ? p.kind === "mobile" || p.kind === "both" : p.kind !== "mobile"
  );

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All works", count: counts.all },
    { id: "web", label: "Websites", count: counts.web },
    { id: "mobile", label: "Mobile apps", count: counts.mobile },
  ];

  return (
    <SmoothScroll>
      <main className="relative z-[1] min-h-screen pt-32 pb-24 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <p className="font-mono text-sm text-muted-foreground mb-3">
            Kelvins Ontiri · Full-stack developer & designer
          </p>
          <h1
            className={cn(
              "bg-clip-text text-5xl md:text-8xl text-transparent mb-6",
              "bg-gradient-to-b from-black/80 to-black/50",
              "dark:bg-gradient-to-b dark:from-white/90 dark:to-white/30"
            )}
          >
            All my works
          </h1>
          <p className="max-w-2xl text-muted-foreground font-mono leading-relaxed">
            Every website, store and app I have built, newest first. Each one opens into a short
            case study that explains what it is, what I made and what it is built with.
          </p>

          <Reels />

          <dl className="mt-10 grid grid-cols-3 max-w-xl gap-4 font-mono">
            {[
              [counts.all, "projects"],
              [counts.mobile, "mobile apps"],
              [counts.live, "live links"],
            ].map(([n, label]) => (
              <div key={label as string} className="border-t border-border pt-3">
                <dt className="sr-only">{label}</dt>
                <dd className="text-3xl md:text-4xl font-bold">{n}</dd>
                <p className="text-xs text-muted-foreground mt-1">{label}</p>
              </div>
            ))}
          </dl>

          <div
            role="tablist"
            aria-label="Filter works"
            className="sticky top-20 z-20 mt-12 mb-10 -mx-4 px-4 py-3 backdrop-blur-md bg-background/70 flex gap-2 overflow-x-auto"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 font-mono text-sm transition-colors",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
                  filter === f.id
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:text-foreground"
                )}
              >
                {f.label} <span className="opacity-70">({f.count})</span>
              </button>
            ))}
          </div>

          <ul className="flex flex-col gap-8 md:gap-12 p-0">
            <AnimatePresence initial={false}>
              {visible.map((project, i) => (
                <WorkRow key={project.id} project={project} number={i + 1} />
              ))}
            </AnimatePresence>
          </ul>

          <div className="mt-24 rounded-2xl border border-border p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-4xl font-bold mb-3">Have a project in mind?</h2>
            <p className="font-mono text-muted-foreground max-w-xl mx-auto mb-6">
              Tell me what you want to build. I will reply with ideas, a timeline and a price.
            </p>
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 font-mono text-sm hover:opacity-90"
            >
              Start a conversation
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
      </main>
    </SmoothScroll>
  );
}

export default WorksPage;
