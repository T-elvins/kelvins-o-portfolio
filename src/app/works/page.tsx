"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import SmoothScroll from "@/components/smooth-scroll";
import projects from "@/data/projects";
import { cn } from "@/lib/utils";
import { WorkRow } from "@/components/works/work-row";
import { Reels } from "@/components/works/reels";
import QuoteEstimator from "@/components/sections/quote-estimator";

type Filter = "all" | "web" | "mobile";

function WorksPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const kindOk = filter === "all" || (filter === "mobile" ? p.kind === "mobile" || p.kind === "both" : p.kind !== "mobile");
      const textOk = !q || `${p.title} ${p.category} ${p.blurb ?? ""}`.toLowerCase().includes(q);
      return kindOk && textOk;
    });
  }, [filter, query]);

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "web", label: "Websites" },
    { id: "mobile", label: "Apps" },
  ];

  return (
    <SmoothScroll>
      <main className="relative z-[1] min-h-screen pt-24 md:pt-32 pb-28 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className={cn("bg-clip-text text-5xl md:text-8xl text-transparent mb-4 bg-gradient-to-b from-black/80 to-black/50 dark:from-white/90 dark:to-white/30")}>
            My works
          </h1>
          <p className="max-w-2xl text-muted-foreground font-mono leading-relaxed">
            {projects.length} websites and apps. Search by name, tap one to see it live.
          </p>

          <div className="sticky top-16 md:top-20 z-20 mt-8 -mx-4 px-4 py-3 backdrop-blur-md bg-background/70 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a site, e.g. perfume"
                aria-label="Search works"
                className="w-full rounded-full border border-border bg-background pl-10 pr-10 py-2.5 font-mono text-sm"
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div role="tablist" aria-label="Filter works" className="flex gap-2 overflow-x-auto">
              {filters.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2 font-mono text-sm transition-colors",
                    filter === f.id ? "bg-foreground text-background border-foreground" : "border-border text-muted-foreground"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-6 flex flex-col gap-6 md:gap-12 p-0">
            <AnimatePresence initial={false}>
              {visible.map((project, i) => (
                <WorkRow key={project.id} project={project} number={i + 1} />
              ))}
            </AnimatePresence>
          </ul>
          {visible.length === 0 && (
            <p className="mt-10 font-mono text-muted-foreground">No work matches “{query}”. Try another name.</p>
          )}

          <Reels />
          <QuoteEstimator />
        </div>
      </main>
    </SmoothScroll>
  );
}

export default WorksPage;
