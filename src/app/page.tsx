'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar/Navbar';
import Hero from '@/components/hero/Hero';
import ProjectsSection from '@/components/ProjectsSection';
import ArchitectureSection from '@/components/ArchitectureSection';
import SkillsSection from '@/components/SkillsSection';
import ExperienceSection from '@/components/ExperienceSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ResumeModal from '@/components/ResumeModal';

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <main>
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />
      <Hero onOpenResume={() => setIsResumeOpen(true)} />
      <ProjectsSection />
      <ArchitectureSection />
      <SkillsSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </main>
  );
}
