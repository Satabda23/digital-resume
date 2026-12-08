"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar/Navbar";
import AboutSection from "@/components/AboutSection";
import RevealObserver from "@/components/RevealObserver";
import Hero from "@/components/hero/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ResumeModal from "@/components/ResumeModal";

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />
      <main id="main-content">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <AboutSection />
        <ProjectsSection />
        <ArchitectureSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
      <RevealObserver />
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </>
  );
}
