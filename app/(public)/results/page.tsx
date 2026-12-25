
import type { Metadata } from "next";
import { ResultsListing } from "./ResultsListing";

export const metadata: Metadata = {
  title: "MCA Entrance Exam Results & Student Success Stories | Crackora",
  description:
    "Explore MCA entrance exam results and student success stories from Crackora. Discover achievements in MAH MCA CET, CUET PG MCA, NIMCET and other entrance examinations.",
  keywords: [
    "MCA entrance exam results",
    "MAH MCA CET results",
    "CUET PG MCA results",
    "NIMCET results",
    "MCA student success stories",
    "Crackora student achievements",
  ],
  alternates: {
    canonical: "https://crackora.com/results",
  },
};

export  default function ResultsPage() {
  return <ResultsListing/>
}
