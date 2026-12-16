import type { Metadata } from "next";
import TimeStudio from "@/components/TimeStudio";

export const metadata: Metadata = {
  title: "Letyar Time — Countdown & Count Up",
  description:
    "Count down to what matters and count up from where it began with Letyar Time, a free time utility by Letyar Labs.",
  openGraph: {
    title: "Letyar Time — Countdown & Count Up",
    description:
      "A beautifully precise countdown and count-up timer by Letyar Labs.",
    url: "https://letyarlabs.com/time",
    siteName: "Letyar Labs",
    type: "website",
  },
};

export default function TimePage() {
  return <TimeStudio />;
}
