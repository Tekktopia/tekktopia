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
    "Tekktopia is a technology company founded in Lagos, Nigeria in 2024. Meet the team, our story and the values behind the software and IT services we deliver to businesses in Nigeria, the UK and Canada.",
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
