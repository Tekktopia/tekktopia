import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import {
  HeroSection,
  NetworkGlobe,
  ServicesGrid,
  WhySection,
  PartnersStrip,
  ProcessSection,
  CTABanner,
} from "@/components/home";

const base = pageMetadata({
  title: "Tekktopia | Tech Company in Lagos, Nigeria — Software, IT Support & Cloud",
  description:
    "Tekktopia is a technology company in Lagos, Nigeria. Custom software, web and mobile apps, managed IT support, cybersecurity, cloud and Microsoft 365 for Nigerian businesses. Book a free consultation.",
  path: "/",
});

export const metadata: Metadata = { ...base, title: { absolute: "Tekktopia | Tech Company in Lagos, Nigeria — Software, IT Support & Cloud" } };

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div aria-hidden style={{ height: 96, position: "relative" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "60%", height: 1, background: "linear-gradient(to right, transparent, rgba(37,99,235,0.35), transparent)" }} />
      </div>
      <NetworkGlobe />
      <ServicesGrid />
      <WhySection />
      <ProcessSection />
      <CTABanner />
      <PartnersStrip />
    </>
  );
}
