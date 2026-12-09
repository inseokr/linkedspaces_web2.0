import type { Metadata } from "next";
import LegalDoc from "@/hyodo/components/LegalDoc";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms for using Hyodo.",
  alternates: {
    canonical: "/terms",
    languages: { en: "/terms", ko: "/ko/terms" },
  },
};

export default function HyodoTermsPage() {
  return <LegalDoc kind="terms" locale="en" />;
}
