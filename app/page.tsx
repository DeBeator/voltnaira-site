"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import LogoIntro from "@/components/LogoIntro";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

// Phase 2: Imports
import FeatureSection from "@/components/FeatureSection";
import ComparisonSection from "@/components/ComparisonSection";
import PricingSection from "@/components/PricingSection";
import CommunitySection from "@/components/CommunitySection";
import WaitlistForm from "@/components/WaitlistForm";
import Footer from "@/components/Footer";

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    if (introComplete && typeof window !== "undefined" && window.location.hash) {
      const timer = setTimeout(() => {
        const id = window.location.hash.substring(1);
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [introComplete]);

  return (
    <div className="relative min-h-screen bg-vn-bg text-[#F5F5F5] overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!loadingComplete && (
          <LoadingScreen
            key="loading"
            onComplete={() => setLoadingComplete(true)}
          />
        )}
      </AnimatePresence>

      {loadingComplete && !introComplete && (
        <LogoIntro
          key="intro"
          onComplete={() => setIntroComplete(true)}
        />
      )}

      {introComplete && (
        <div className="flex flex-col min-h-screen animate-fade-in">
          <Navbar />
          
          <main className="flex-grow">
            {/* Hero Section - fully built */}
            <Hero />

            {/* Phase 2: FeatureSection x4 */}
            <div id="features">
              <FeatureSection
                eyebrow="Live Monitoring"
                title="See your savings in real naira, updated live"
                description="No more guessing. VoltNaira translates every watt of solar you generate into exact naira saved — compared against your DISCO tariff and what a generator would have cost you."
                screenshotSrc="/screenshots/dashboard.jpg"
                reverse={false}
                accentStat={{ value: "₦4M", label: "avg. yearly generator fuel spend in Lagos households" }}
              />
              <FeatureSection
                eyebrow="Load-Shedding Coach"
                title="Know exactly how long your battery will last"
                description="When NEPA goes, VoltNaira calculates your Time-To-Empty down to the minute — based on your real battery capacity, current load, and solar input — so you're never caught in the dark."
                screenshotSrc="/screenshots/analytics.jpg"
                reverse={true}
              />
              <FeatureSection
                eyebrow="Diagnostics"
                title="Catch dust, faults, and inefficiencies before they cost you"
                description="VoltNaira compares your panel output against expected irradiance for your region — including Harmattan dust season — and tells you exactly how much you're losing, in naira, before it becomes a bigger problem."
                screenshotSrc="/screenshots/diagnostics.jpg"
                reverse={false}
              />
              <FeatureSection
                eyebrow="Installer Marketplace"
                title="Find vetted solar engineers near you"
                description="Stop asking WhatsApp groups who's a good installer. Browse verified, reviewed technicians near you, book service, and pay securely — all inside the app."
                screenshotSrc="/screenshots/installers.jpg"
                reverse={true}
              />
            </div>

            {/* Phase 2: ComparisonSection */}
            <div id="how-it-works">
              <ComparisonSection />
            </div>

            {/* Pricing Section */}
            <div id="pricing">
              <PricingSection />
            </div>

            {/* Phase 2: CommunitySection */}
            <div>
              <CommunitySection />
            </div>

            {/* Phase 2: WaitlistForm */}
            <div id="waitlist">
              <WaitlistForm />
            </div>
          </main>

          {/* Phase 2: Footer */}
          <Footer />
        </div>
      )}
    </div>
  );
}

