import React from "react";
import AboutClient from "./AboutClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'About | VoltNaira',
  description: 'Why VoltNaira exists — the intelligent solar companion for Nigerian households.',
};

export default function AboutPage() {
  return <AboutClient />;
}
