import type { Metadata } from "next";
import LegalDoc from "@/hyodo/components/LegalDoc";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What Hyodo collects, why, who can see it, and how to delete it.",
  alternates: {
    canonical: "/privacy",
    languages: { en: "/privacy", ko: "/ko/privacy" },
  },
};

export default function HyodoPrivacyPage() {
  return <LegalDoc kind="privacy" locale="en" />;
}
