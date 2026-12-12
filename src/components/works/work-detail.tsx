"use client";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import SmoothScroll from "@/components/smooth-scroll";
import { FloatingDock } from "@/components/ui/floating-dock";
import projects from "@/data/projects";
import { WorkPreview, splitTitle } from "./work-preview";

export default function WorkDetail({ id }: { id: string }) {
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const { name, subtitle } = splitTitle(project.title);
  const accent = project.accent ?? "#888888";
  const hasLive = project.live && project.live !== "#";

  return (
    <SmoothScroll>
      <main className="relative z-[1] min-h-screen pt-28 pb-24 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/works"
            className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden />
            All works
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4 font-mono text-xs text-muted-foreground">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: accent }} aria-hidden />
            {project.category}
            <span aria-hidden>·</span>
            Project {index + 1} of {projects.length}
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">{name}</h1>
          {subtitle && <p className="font-mono text-muted-foreground mt-2 text-lg">{subtitle}</p>}
          {project.blurb && <p className="mt-5 text-lg text-muted-foreground max-w-2xl leading-relaxed">{project.blurb}</p>}

          {hasLive && (
            <Link
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-2.5 font-mono text-sm hover:opacity-90"
            >
              {project.liveLabel ?? "Visit website"}
              <ArrowUpRight className="w-4 h-4" aria-hidden />
            </Link>
          )}

          {project.video ? (
            <video src={project.video} poster={project.src} controls playsInline preload="metadata" className="mt-10 w-full max-h-[75dvh] rounded-xl bg-black object-contain shadow-xl" />
          ) : (
            <WorkPreview project={project} sizes="(min-width:896px) 896px, 100vw" className="mt-10 shadow-xl" />
          )}
          {project.screenshots.map((s) => (
            <img key={s} src={s} alt="" loading="lazy" className="mt-6 w-full rounded-xl border border-border" />
          ))}

          <div className="mt-12 flex flex-col sm:flex-row sm:justify-evenly gap-6">
            {project.skills.frontend?.length > 0 && (
              <div className="flex flex-col-reverse items-center gap-2 text-3xl">
                <p className="text-sm text-muted-foreground">Frontend</p>
                <FloatingDock items={project.skills.frontend} />
              </div>
            )}
            {project.skills.backend?.length > 0 && (
              <div className="flex flex-col-reverse items-center gap-2 text-3xl">
                <p className="text-sm text-muted-foreground">Backend</p>
                <FloatingDock items={project.skills.backend} />
              </div>
            )}
          </div>

          <div className="mt-12 rounded-2xl border border-border bg-card/60 p-4 md:p-8">{project.content}</div>

          <nav aria-label="More projects" className="mt-16 grid sm:grid-cols-2 gap-4">
            <Link
              href={`/works/${prev.id}`}
              className="group rounded-2xl border border-border p-5 hover:bg-card transition-colors"
            >
              <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <ArrowLeft className="w-4 h-4" aria-hidden /> Previous
              </span>
              <span className="block mt-2 font-bold group-hover:underline underline-offset-4">
                {splitTitle(prev.title).name}
              </span>
            </Link>
            <Link
              href={`/works/${next.id}`}
              className="group rounded-2xl border border-border p-5 hover:bg-card transition-colors sm:text-right"
            >
              <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground sm:justify-end">
                Next <ArrowRight className="w-4 h-4" aria-hidden />
              </span>
              <span className="block mt-2 font-bold group-hover:underline underline-offset-4">
                {splitTitle(next.title).name}
              </span>
            </Link>
          </nav>
        </div>
      </main>
    </SmoothScroll>
  );
}
