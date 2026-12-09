import React from "react";
import { Metadata } from "next";
import { getMetadata, generateBreadcrumbSchema } from "@/lib/seo";
import { BrandsShowcaseClient } from "@/components/BrandsShowcaseClient";

export const metadata: Metadata = getMetadata({
  title: "Our Partner Brands | Schools & Colleges",
  description:
    "Explore the schools and colleges trusting Pii Digital Media with their digital presence, admission campaigns, and brand growth.",
  path: "/brands",
  keywords: [
    "Pii Digital Media brands",
    "school digital marketing partners",
    "college digital marketing partners",
    "CMR schools and colleges marketing",
  ],
});

export default function BrandsPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://piidigitalmedia.com" },
    { name: "Our Brands", url: "https://piidigitalmedia.com/brands" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BrandsShowcaseClient />
    </>
  );
}
