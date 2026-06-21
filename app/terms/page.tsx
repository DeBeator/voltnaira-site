import React from "react";
import TermsClient from "./TermsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | VoltNaira",
  description: "Terms of Service for VoltNaira — the intelligent solar companion.",
};

export default function TermsPage() {
  return <TermsClient />;
}
