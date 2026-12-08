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
import ProductsSection from "@/components/home/ProductsSection";

const base = pageMetadata({
  title: "Tekktopia | Tech Company in Lagos, Nigeria — Software, IT Support & Cloud",
  description:
    "Tekktopia is a tech company and Microsoft partner in Lagos, Nigeria: custom software, web and mobile apps, IT support, cybersecurity, cloud and Microsoft 365.",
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
      <ProductsSection />
      <WhySection />
      <ProcessSection />
      <CTABanner />
      <PartnersStrip />
    </>
  );
}
