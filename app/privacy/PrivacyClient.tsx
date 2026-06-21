"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyClient() {
  const sections = [
    {
      title: "1. Information We Collect",
      content: "We collect information you provide directly to us when creating an account, including your name, email address, and phone number. We also collect data regarding your hardware and solar system configuration, live energy readings (generation and consumption), region or location info to fetch solar irradiance, and device information to optimize performance.",
    },
    {
      title: "2. How We Use Your Information",
      content: "Your information is used to calculate exact Naira savings estimates, determine battery Time-To-Empty metrics, send push notifications or load-shedding alerts, improve application features, and match you with verified solar engineers in the Installer Marketplace when you request service.",
    },
    {
      title: "3. Data Storage",
      content: "Energy metrics and user preferences are cached and stored locally on your mobile device. If your account is connected and synced, this information is securely stored in our cloud infrastructure to allow multi-device login and data preservation.",
    },
    {
      title: "4. Third-Party Services",
      content: "VoltNaira integrates with several secure third-party platforms to power core services: Google OAuth for secure login authentication, Flutterwave for encrypted transaction processing, Firebase for system alerts and push notifications, Solarman API for retrieving hardware monitoring data, and Open-Meteo for fetching local solar irradiance/weather forecasts.",
    },
    {
      title: "5. Data Sharing",
      content: "VoltNaira does not sell, lease, or distribute your personal data to third-party marketers. The Installer Marketplace shares only necessary contact information (such as your phone number and approximate location) with solar technicians once you book a service directly through the app.",
    },
    {
      title: "6. Your Rights",
      content: "You retain full ownership and control of your personal data. You may access, correct, or request the permanent deletion of your account and all associated metrics at any time by reaching out to our support team.",
    },
    {
      title: "7. Data Security",
      content: "We employ industry-standard encryption protocols and secure socket layer technologies to protect all personal information and credentials. However, no electronic transmission or cloud storage system is 100% secure, and we cannot guarantee absolute security.",
    },
    {
      title: "8. Children's Privacy",
      content: "VoltNaira is not designed for or targeted at children. We do not knowingly collect personal data from individuals under 18 years of age. If we discover that a user under 18 has signed up, we will delete their profile immediately.",
    },
    {
      title: "9. Changes to This Policy",
      content: "We may update this Privacy Policy from time to time to reflect operational changes or compliance updates. Any amendments will be published on this page with an updated 'Last updated' revision date.",
    },
    {
      title: "10. Contact Us",
      content: "If you have any questions or data privacy inquiries, please contact our data privacy officer at voltnaira.app@gmail.com.",
    },
  ];

  return (
    <div className="relative min-h-screen bg-vn-bg text-[#F5F5F5] flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="border-b border-white/5 pb-8 mb-12">
            <h1 className="text-3xl sm:text-4xl font-medium text-white tracking-tight mb-3">
              Privacy Policy
            </h1>
            <p className="text-sm text-vn-text-muted">
              Last updated: June 2026
            </p>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-10">
            {sections.map((section, idx) => (
              <div key={idx} className="flex flex-col gap-3">
                <h2 className="text-xl font-medium text-vn-accent tracking-tight">
                  {section.title}
                </h2>
                <p className="text-base text-vn-text-muted leading-relaxed">
                  {section.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
