import type { Metadata } from "next";
import LegalDoc from "@/hyodo/components/LegalDoc";

export const metadata: Metadata = {
  title: "Support",
  description: "How Hyodo works, common fixes, and how to reach us.",
  alternates: {
    canonical: "/support",
    languages: { en: "/support", ko: "/ko/support" },
  },
};

export default function HyodoSupportPage() {
  return <LegalDoc kind="support" locale="en" />;
}
