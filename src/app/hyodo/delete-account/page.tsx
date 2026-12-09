import type { Metadata } from "next";
import DeleteAccountDoc from "@/hyodo/components/DeleteAccountDoc";

export const metadata: Metadata = {
  title: "Delete your account",
  description:
    "How to delete your Hyodo account and data, in the app or by email.",
  alternates: {
    canonical: "/delete-account",
    languages: { en: "/delete-account", ko: "/ko/delete-account" },
  },
};

export default function HyodoDeleteAccountPage() {
  return <DeleteAccountDoc locale="en" />;
}
