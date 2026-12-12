"use client";
import React, { CSSProperties } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";
import { WorkPreview, splitTitle } from "./work-preview";

export function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const { name, subtitle } = splitTitle(project.title);
  const accent = project.accent ?? "#888888";
  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
    >
      <Link
        href={`/works/${project.id}`}
        aria-label={`Open case study: ${project.title}`}
        className="group relative block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
        style={{ ["--accent" as string]: accent } as CSSProperties}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-px rounded-[1.1rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          style={{ background: "linear-gradient(140deg, var(--accent), transparent 65%)" }}
        />
        <article className="relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-3 transition-transform duration-300 group-hover:-translate-y-1">
          <WorkPreview project={project} />
          <div className="px-1 pb-1">
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-2">
              <span aria-hidden className="inline-block h-2 w-2 rounded-full" style={{ background: accent }} />
              {project.category}
            </div>
            <h3 className="text-xl font-bold leading-snug">{name}</h3>
            {subtitle && <p className="text-sm font-mono text-muted-foreground mt-0.5">{subtitle}</p>}
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3">{project.blurb}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-mono underline-offset-4 group-hover:underline">
              Open the case study
              <ArrowUpRight className="w-4 h-4" aria-hidden />
            </span>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}
