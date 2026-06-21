import React from "react";
import BlogClient from "./BlogClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | VoltNaira",
  description: "Read our latest blog posts, guides, and tips for optimizing solar investment and tracking energy in Nigeria.",
};

export default function BlogPage() {
  return <BlogClient />;
}
