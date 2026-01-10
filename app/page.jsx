"use client";

import ScrollVelocity from "@/components/animations/ScrollVelocity";
import HeroSection from "@/components/home-page/HeroSection";
import CodePreview from "@/components/home-page/CodePreview";
import StatsSection from "@/components/home-page/StatsSection";
import FeaturesSection from "@/components/home-page/FeaturesSection";
import CTASection from "@/components/home-page/CTASection"; 
import ScrollWordReveal from "@/components/home-page/ScrollWordReveal"; 
import HomeFooter from "@/components/home-page/HomeFooter";
import { ReactLenis } from 'lenis/react';
import DelicateAsciiDots from "@/components/animations/DelicateAsciiDots";
import { BridgeDivider } from "@/components/home-page/HomeSvgs";

export default function Home() {
  return (
    <ReactLenis root>
    <main className="min-h-screen relative bg-linear-to-b from-slate-950 to-slate-900">
      {/* VerticalBarsNoise Background */}
      <div className="fixed inset-0 w-full h-full overflow-hidden " aria-hidden="true">
         <DelicateAsciiDots />
      </div>

      {/* Hero Section */}
      <HeroSection />

      
      {/* Code Preview Section */}
      <CodePreview />

      <BridgeDivider />

      <ScrollWordReveal />
      
      {/* Stats Section */}
      <StatsSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* CTA Section */}
      <CTASection />

      <HomeFooter /> 
    </main>
    </ReactLenis>
  );
}