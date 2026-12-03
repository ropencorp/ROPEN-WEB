"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";
import ClientsCarousel from "@/components/ClientsCarousel";
import SolutionsSection from "@/components/sections/solutions";
import CasesSection from "@/components/sections/cases";
import StackSection from "@/components/sections/stack";
import CertificationsSection from "@/components/sections/certifications";
import ProcessSection from "@/components/sections/process";

function MainPage() {
  return (
    <>
      <SmoothScroll>
        <main>
          <HeroSection />
          <ClientsCarousel />
          <SolutionsSection />
          <CasesSection />
          <StackSection />
          <CertificationsSection />
          <ProcessSection />
          <ContactSection />
        </main>
      </SmoothScroll>
    </>
  );
}

export default MainPage;
