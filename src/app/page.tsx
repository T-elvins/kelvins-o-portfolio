"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import ProjectsSection from "@/components/sections/projects";
import QuoteEstimator from "@/components/sections/quote-estimator";
import FAQ from "@/components/sections/faq";
import CarePlans from "@/components/sections/care-plans";
import HowIWork from "@/components/sections/how-i-work";
import { Reels } from "@/components/works/reels";
import ContactSection from "@/components/sections/contact";
import AnimatedBackground from "@/components/animated-background";
import SkillsSection from "@/components/sections/skills";
import HeroSection from "@/components/sections/hero";

function MainPage() {
  return (
    <>
      <SmoothScroll>
        <main className={cn("bg-slate-100 dark:bg-transparent")}>
          <div className="top-0 z-0 fixed w-full h-dvh overflow-hidden">
            <AnimatedBackground />
          </div>
          <HeroSection />
          <SkillsSection />
          <ProjectsSection />
          <Reels limit={4} />
          <HowIWork />
          <QuoteEstimator />
          <CarePlans />
          <FAQ />
          <ContactSection />
        </main>
      </SmoothScroll>
    </>
  );
}

export default MainPage;
