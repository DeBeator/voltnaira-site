import React from "react";
import PrivacyClient from "./PrivacyClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | VoltNaira",
  description: "Privacy Policy for VoltNaira — details on how we collect and process your solar energy data safely.",
};

export default function PrivacyPage() {
  return <PrivacyClient />;
}
