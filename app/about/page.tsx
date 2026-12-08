import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import {
  AboutHero,
  MissionSection,
  StatsSection,
  TeamSection,
  ValuesSection,
} from "@/components/about";
import { CTABanner } from "@/components/home";

export const metadata: Metadata = pageMetadata({
  title: "About Us — Lagos-Based Technology Company",
  description:
    "Tekktopia is a technology company founded in Lagos, Nigeria in 2024, building software and IT systems for businesses in Nigeria, the UK and Canada.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionSection />
      <StatsSection />
      <TeamSection />
      <ValuesSection />
      <CTABanner />
    </>
  );
}
