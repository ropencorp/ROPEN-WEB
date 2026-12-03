"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";
import ClientsCarousel from "@/components/ClientsCarousel";
import SolutionsSection from "@/components/sections/solutions";
import CasesSection from "@/components/sections/cases";

function MainPage() {
  return (
    <>
      <SmoothScroll>
        <main>
          <HeroSection />
          <ClientsCarousel />
          <SolutionsSection />
          <CasesSection />
          <ContactSection />
        </main>
      </SmoothScroll>
    </>
  );
}

export default MainPage;
