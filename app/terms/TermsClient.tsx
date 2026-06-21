"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsClient() {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: "By accessing or using the VoltNaira website and mobile application, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.",
    },
    {
      title: "2. Description of Service",
      content: "VoltNaira is a hardware-agnostic mobile application for tracking, visualizing, and optimizing the return on investment (ROI) of hybrid solar installations in Nigeria. The service converts solar energy metrics into exact Naira savings, helping users make intelligent decisions about their electricity usage, solar system sizing, and overall backup capabilities.",
    },
    {
      title: "3. User Responsibilities",
      content: "Users are responsible for providing accurate hardware and solar system configuration information to ensure precision in savings tracking and time-to-empty calculations. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.",
    },
    {
      title: "4. Subscription & Payments",
      content: "Certain advanced features and services may require a paid subscription. All subscription payments are processed securely through Flutterwave. Premium tier billing is handled on a recurring monthly or annual basis. Details regarding the billing cycle, current fees, and our refund policy are provided at the time of purchase.",
    },
    {
      title: "5. Installer Marketplace Terms",
      content: "VoltNaira facilitates connections between users and independent third-party solar installers and technicians. A verification badge on a technician's profile indicates identity and credential verification only; it does not constitute a guarantee of work quality, performance, or suitability. All contract agreements and disputes must be handled directly between the user and the installer.",
    },
    {
      title: "6. Disclaimer of Savings Estimates",
      content: "All energy savings, ROI, generator fuel offset, and Time-To-Empty battery calculations displayed within the VoltNaira application are mathematical estimates based on user-provided system metrics, regional solar irradiance data, and reference formulas. Actual results will vary depending on hardware measurement accuracy, real-time weather conditions, and home energy consumption patterns.",
    },
    {
      title: "7. Limitation of Liability",
      content: "In no event shall VoltNaira, its founders, developers, or affiliates be liable for any damages arising out of the use or inability to use the services, including but not limited to hardware malfunction, power outages, data inaccuracy, or disputes originating from the installer marketplace.",
    },
    {
      title: "8. Termination",
      content: "We reserve the right to terminate or suspend your access to our service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms of Service.",
    },
    {
      title: "9. Governing Law",
      content: "These Terms of Service shall be governed by and construed in accordance with the laws of the Federal Republic of Nigeria, without regard to its conflict of law provisions.",
    },
    {
      title: "10. Changes to These Terms",
      content: "VoltNaira reserves the right, at our sole discretion, to modify or replace these terms at any time. By continuing to access or use our service after those revisions become effective, you agree to be bound by the revised terms.",
    },
    {
      title: "11. Contact Us",
      content: "If you have any questions or feedback regarding these Terms of Service, please contact our support team at voltnaira.app@gmail.com.",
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
              Terms of Service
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
