"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import { CTABanner } from "@/components/home";
import { useTheme } from "@/context/ThemeContext";

const CATEGORIES = ["All", "Web App", "Website", "Our Products"];

/** Real client work only. Other clients are listed in OTHER_CLIENTS below. */
const PROJECTS = [
  {
    id: 1,
    title: "Rent Tracker & Client Portal",
    client: "Almond & Gavel",
    category: "Web App",
    description:
      "Rent tracking for a Lagos legal and property firm and its landlord clients: tenancy schedules, part payments, automatic email reminders, receipts, push alerts and a document drive. Self-hosted on the firm's own server.",
    tags: ["React", "Node.js", "PostgreSQL", "Docker"],
    color: "#F97316",
    year: "2026",
  },
  {
    id: 2,
    title: "Real Estate Booking Platform",
    client: "CribXpert",
    category: "Web App",
    description:
      "A property platform for guests and hosts, with listings, bookings, KYC checks, payments, messaging and an admin portal for the operations team.",
    tags: ["React", "TypeScript", "Supabase", "Tailwind"],
    color: "#F97316",
    year: "Live",
  },
  {
    id: 3,
    title: "Company Website",
    client: "Linerose Financials",
    category: "Website",
    description:
      "A new website for a Canadian financial services firm: clear service pages, fast loading and easy contact for new clients.",
    tags: ["React", "TypeScript", "Vercel"],
    color: "#3B82F6",
    year: "2026",
  },
  {
    id: 4,
    title: "TopiaDesk",
    client: "Tekktopia",
    category: "Our Products",
    description:
      "Our customer support and CRM platform: one inbox for email, WhatsApp, portal and voice, customer records, SLA monitoring and IT asset management. Live at topiadesk.com.",
    tags: ["React", "TypeScript", "PostgreSQL", "Cloud"],
    color: "#3B82F6",
    year: "Live",
  },
  {
    id: 5,
    title: "Schoolivio",
    client: "Tekktopia",
    category: "Our Products",
    description:
      "Our school management software for Nigerian schools: admissions, fees, exams, results, timetable, attendance, payroll, accounts and school email, with a parent portal and live school bus tracking. Live at schoolivio.com.",
    tags: ["React", "TypeScript", "PostgreSQL", "AI Assistant"],
    color: "#3B82F6",
    year: "Live",
  },
];

// "Jide Onasile & Co" hidden for now
const OTHER_CLIENTS = ["Top-Zest Professionals", "Szndpay"];

export default function ProjectsPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const pageRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  useGSAP(
    () => {
      gsap.set(".pp-eyebrow", { autoAlpha: 0, y: 16 });
      gsap.set(".pp-word", { yPercent: 110 });
      gsap.set(".pp-body", { autoAlpha: 0, y: 22, filter: "blur(4px)" });
      gsap.set(".pp-filter", { autoAlpha: 0, y: 14 });

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .to(".pp-eyebrow", { autoAlpha: 1, y: 0, duration: 0.6 }, 0.15)
        .to(".pp-word", { yPercent: 0, duration: 1, stagger: 0.07 }, "-=0.35")
        .to(
          ".pp-body",
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.7 },
          "-=0.5"
        )
        .to(".pp-filter", { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.3");
    },
    { scope: pageRef }
  );

  return (
    <>
      <main ref={pageRef} style={{ background: isLight ? "#F8FAFC" : "#04080F", minHeight: "100vh" }}>
        {/* ── Decorative bg ── */}
        <div
          aria-hidden
          className="fixed inset-0 pointer-events-none overflow-hidden"
        >
          <div
            style={{
              position: "absolute",
              width: 900,
              height: 900,
              borderRadius: "50%",
              top: "0%",
              left: "50%",
              transform: "translateX(-50%)",
              background: isLight
                ? "radial-gradient(ellipse, rgba(37,99,235,0.05) 0%, transparent 70%)"
                : "radial-gradient(ellipse, rgba(37,99,235,0.09) 0%, transparent 65%)",
              filter: "blur(80px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 500,
              height: 500,
              borderRadius: "50%",
              bottom: "10%",
              right: "-5%",
              background: isLight
                ? "radial-gradient(circle, rgba(249,115,22,0.055) 0%, transparent 74%)"
                : "radial-gradient(circle, rgba(249,115,22,0.07) 0%, transparent 65%)",
              filter: "blur(80px)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: isLight
              ? "linear-gradient(rgba(15,23,42,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(15,23,42,0.06) 1px,transparent 1px)"
              : "linear-gradient(rgba(255,255,255,0.022) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.022) 1px,transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        {/* ── Hero ── */}
        <section
          className="relative flex flex-col items-center justify-center text-center"
          style={{ paddingTop: 160, paddingBottom: 72 }}
        >
          <div
            aria-hidden
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background: isLight
                ? "linear-gradient(to right, transparent, rgba(15,23,42,0.12), transparent)"
                : "linear-gradient(to right, transparent, rgba(255,255,255,0.07), transparent)",
            }}
          />

          <div className="relative max-w-4xl mx-auto px-5 sm:px-8">
            {/* Eyebrow */}
            <div className="pp-eyebrow flex items-center justify-center gap-3 mb-7">
              <span
                style={{
                  height: 1,
                  width: 24,
                  background: "#F97316",
                  display: "block",
                  borderRadius: 99,
                }}
              />
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 10.5,
                  textTransform: "uppercase",
                  letterSpacing: "0.28em",
                  color: isLight ? "rgba(15, 23, 42, 0.50)" : "rgba(255,255,255,0.45)",
                }}
              >
                Our Work
              </span>
              <span
                style={{
                  height: 1,
                  width: 24,
                  background: "#F97316",
                  display: "block",
                  borderRadius: 99,
                }}
              />
            </div>

            {/* Headline */}
            <h1
              className="font-display font-black uppercase mx-auto"
              style={{
                fontSize: "clamp(38px,6vw,78px)",
                lineHeight: 0.9,
                letterSpacing: "-0.04em",
              }}
            >
              {[
                { word: "Featured", orange: false },
                { word: "Projects.", orange: true },
              ].map(({ word, orange }, i) => (
                <span
                  key={i}
                  className="inline-block overflow-hidden align-bottom pb-1 mr-[0.15em]"
                >
                  <span
                    className="pp-word inline-block"
                    style={{ color: orange ? "#F97316" : isLight ? "#0F172A" :  "#ffffff" }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            <p
              className="pp-body mt-8 mx-auto"
              style={{
                fontSize: "clamp(15px,1.7vw,19px)",
                color: isLight ? "rgba(15, 23, 42, 0.60)" :  "rgba(255,255,255,0.60)",
                fontWeight: 300,
                lineHeight: 1.9,
                maxWidth: 540,
              }}
            >
              A selection of the products, platforms, and solutions we&apos;ve
              built for clients in Nigeria, Canada and beyond.
            </p>
          </div>
        </section>

        {/* ── Filter tabs ── */}
        <div className="pp-filter relative max-w-7xl mx-auto px-5 sm:px-8 md:px-12 mb-14">
          <div className="flex flex-wrap gap-2 justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                style={{
                  padding: "8px 22px",
                  borderRadius: 99,
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.25s",
                  border:
                    active === cat
                      ? "1px solid rgba(249,115,22,0.5)"
                      : isLight
                        ? "1px solid rgba(15,23,42,0.12)"
                        : "1px solid rgba(255,255,255,0.1)",

                  background:
                    active === cat
                      ? isLight
                        ? "rgba(249,115,22,0.08)"
                        : "rgba(249,115,22,0.12)"
                      : isLight
                        ? "rgba(15,23,42,0.03)"
                        : "rgba(255,255,255,0.03)",

                  color:
                    active === cat
                      ? "#F97316"
                      : isLight
                        ? "rgba(15,23,42,0.68)"
                        : "rgba(255,255,255,0.55)",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ── Projects grid ── */}
        <section style={{ paddingBottom: 96 }}>
          <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filtered.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <p
                  style={{ color: isLight ? "rgba(15, 23, 42, 0.35)" : "rgba(255,255,255,0.35)", fontSize: 15 }}
                >
                  No projects in this category yet. Check back soon.
                </p>
              </div>
            )}

            <p className="mt-10 text-center">
              <Link
                href="/projects/almond-gavel-rent-tracker"
                className="inline-flex items-center gap-2 font-semibold"
                style={{ fontSize: 15, color: "#F97316" }}
              >
                Read the case study: rent tracking software for Almond &amp; Gavel →
              </Link>
            </p>

            <p
              className="mt-8 text-center"
              style={{ fontSize: 14, lineHeight: 1.8, color: isLight ? "rgba(15,23,42,0.6)" : "rgba(255,255,255,0.55)" }}
            >
              We also work with{" "}
              {OTHER_CLIENTS.map((name, i) => (
                <span key={name}>
                  <span style={{ color: isLight ? "#0F172A" : "#fff", fontWeight: 500 }}>{name}</span>
                  {i < OTHER_CLIENTS.length - 2 ? ", " : i === OTHER_CLIENTS.length - 2 ? " and " : "."}
                </span>
              ))}
            </p>
          </div>
        </section>
      </main>
      <CTABanner />
    </>
  );
}

type Project = (typeof PROJECTS)[0];

function ProjectCard({ project }: { project: Project }) {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        borderRadius: 20,
        background: isLight ? "rgba(15, 23, 42, 0.04)" : "rgba(255,255,255,0.028)",
        border: hovered ? `1px solid ${project.color}35` : isLight ? "1px solid rgba(15,23,42,0.12)" : "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(12px)",
        overflow: "hidden",
        transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s",
        boxShadow: hovered ? `0 0 48px ${project.color}16` : "none",
        transform: hovered ? "translateY(-4px)" : "none",
      }}
    >
      {/* Colour top accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          borderRadius: "20px 20px 0 0",
          background: isLight ? `linear-gradient(to right, ${project.color}80, transparent)` : `linear-gradient(to right, ${project.color}cc, transparent)`,
        }}
      />

      {/* Visual placeholder */}
      <div
        style={{
          height: 180,
          background: isLight ? `linear-gradient(135deg, ${project.color}12 0%, rgba(15,23,42,0.02) 100%)` : `linear-gradient(135deg, ${project.color}18 0%, ${project.color}06 100%)`,
          borderBottom: isLight ? "1px solid rgba(15, 23, 42, 0.08)" : "1px solid rgba(255,255,255,0.05)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative rings */}
        <div
          style={{
            width: 90,
            height: 90,
            borderRadius: "50%",
            background: isLight ? `radial-gradient(circle, ${project.color}22, ${project.color}05)` : `radial-gradient(circle, ${project.color}35, ${project.color}06)`,
            border: isLight ? `1px solid ${project.color}45` : `1px solid ${project.color}30`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 11,
              background: project.color,
              opacity: 0.65,
            }}
          />
        </div>

        {/* Year badge */}
        <div
          style={{
            position: "absolute",
            top: 14,
            right: 16,
            fontFamily: "monospace",
            fontSize: 10,
            color: isLight ? "rgba(15, 23, 42, 0.28)" : "rgba(255,255,255,0.28)",
            letterSpacing: "0.12em",
          }}
        >
          {project.year}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "24px 26px 26px" }}>
        <div style={{ marginBottom: 10 }}>
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: project.color,
              opacity: 0.85,
            }}
          >
            {project.category} &middot; {project.client}
          </span>
        </div>

        <h3
          className="font-display font-bold mb-3"
          style={{
            fontSize: 18,
            color: isLight ? "#0F172A" : "#fff",
            letterSpacing: "-0.02em",
            lineHeight: 1.3,
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontSize: 13.5,
            color: isLight ? "rgba(15, 23, 42, 0.52)" : "rgba(255,255,255,0.52)",
            lineHeight: 1.78,
            fontWeight: 300,
            marginBottom: 20,
          }}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 11,
                fontFamily: "monospace",
                padding: "4px 10px",
                borderRadius: 99,
                background: isLight ? "rgba(15, 23, 42, 0.08)" :  "rgba(255,255,255,0.05)",
                border: isLight ? "1px solid rgba(15, 23, 42, 0.10)" :  "1px solid rgba(255,255,255,0.08)",
                color: isLight ? "rgba(15, 23, 42, 0.45)" :  "rgba(255,255,255,0.45)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
