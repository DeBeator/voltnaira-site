import React from "react";
import ContactClient from "./ContactClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Contact | VoltNaira',
  description: 'Get in touch with the VoltNaira team.',
};

export default function ContactPage() {
  return <ContactClient />;
}
