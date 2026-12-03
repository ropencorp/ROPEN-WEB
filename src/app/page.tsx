"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import ProjectsSection from "@/components/sections/projects";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";
import ClientsCarousel from "@/components/ClientsCarousel";

function MainPage() {
  return (
    <>
      <SmoothScroll>
        <main>
          <HeroSection />
          <ClientsCarousel />
          <ProjectsSection />
          <ContactSection />
        </main>
      </SmoothScroll>
    </>
  );
}

export default MainPage;
