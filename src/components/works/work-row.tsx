"use client";
import React, { CSSProperties } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { WorkPreview, StackChips, splitTitle } from "./work-preview";

export function WorkRow({ project, number }: { project: Project; number: number }) {
  const { name, subtitle } = splitTitle(project.title);
  const accent = project.accent ?? "#888888";
  const flip = number % 2 === 0;
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
      className="list-none"
    >
      <Link
        href={`/works/${project.id}`}
        aria-label={`Open case study: ${project.title}`}
        className="group relative block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
        style={{ ["--accent" as string]: accent } as CSSProperties}
      >
        <article className="grid grid-cols-1 gap-6 lg:gap-10 lg:grid-cols-12 items-center rounded-2xl border border-border bg-card/60 p-4 md:p-6 transition-colors duration-300 group-hover:bg-card">
          <div className={cn("min-w-0 lg:col-span-7", flip && "lg:order-2")}>
            <WorkPreview
              project={project}
              sizes="(min-width:1024px) 640px, 100vw"
              className="shadow-lg group-hover:shadow-xl transition-shadow"
            />
          </div>
          <div className={cn("min-w-0 lg:col-span-5", flip && "lg:order-1")}>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono text-sm px-2 py-0.5 rounded-md text-black" style={{ background: accent }}>
                {String(number).padStart(2, "0")}
              </span>
              <span className="text-xs font-mono text-muted-foreground">{project.category}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold leading-tight">{name}</h2>
            {subtitle && <p className="font-mono text-sm text-muted-foreground mt-1">{subtitle}</p>}
            <p className="mt-4 text-muted-foreground leading-relaxed">{project.blurb}</p>
            <div className="mt-5">
              <StackChips project={project} />
            </div>
            <span className="mt-6 inline-flex items-center gap-1 font-mono text-sm underline-offset-4 group-hover:underline">
              Open the case study
              <ArrowUpRight className="w-4 h-4" aria-hidden />
            </span>
          </div>
        </article>
      </Link>
    </motion.li>
  );
}
