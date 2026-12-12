"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import projects from "@/data/projects";
import { cn } from "@/lib/utils";
import { FeaturedCard } from "../works/featured-card";

const ProjectsSection = () => {
  const featured = projects.filter((p) => p.featured);
  return (
    <section id="projects" className="relative z-[1] max-w-7xl mx-auto px-4 md:px-8 pb-24">
      <Link href={"#projects"}>
        <h2
          className={cn(
            "bg-clip-text text-4xl text-center text-transparent md:text-7xl pt-16",
            "bg-gradient-to-b from-black/80 to-black/50",
            "dark:bg-gradient-to-b dark:from-white/80 dark:to-white/20 dark:bg-opacity-50 mb-4"
          )}
        >
          Featured Work
        </h2>
      </Link>
      <p className="text-center text-muted-foreground font-mono max-w-2xl mx-auto mb-14">
        {featured.length} projects that show what I build: online stores, a car
        marketplace, logistics websites and a mobile app.
        Tap any card to read how it works.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {featured.map((project, index) => (
          <FeaturedCard key={project.id} project={project} index={index} />
        ))}
      </div>

      <div className="mt-14 flex flex-col items-center gap-3">
        <Link
          href="/works"
          className="group relative z-[1] inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 font-mono text-sm hover:opacity-90 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
        >
          See all {projects.length} works
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
        <p className="text-xs font-mono text-muted-foreground">
          Filter by websites or mobile apps on the works page.
        </p>
      </div>
    </section>
  );
};

export default ProjectsSection;
