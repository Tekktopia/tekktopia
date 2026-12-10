import type { MetadataRoute } from "next";
import SERVICES from "@/lib/services-data";
import INSIGHTS from "@/lib/insights";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

type Freq = MetadataRoute.Sitemap[number]["changeFrequency"];

const PAGES: { path: string; priority: number; changeFrequency: Freq }[] = [
  { path: "",                            priority: 1.0,  changeFrequency: "weekly"  },
  { path: "/tech-company-lagos-nigeria", priority: 0.95, changeFrequency: "monthly" },
  { path: "/microsoft-partner-lagos-nigeria", priority: 0.9, changeFrequency: "monthly" },
  { path: "/it-support-company-lagos",   priority: 0.9,  changeFrequency: "monthly" },
  { path: "/software-development-company-lagos", priority: 0.9, changeFrequency: "monthly" },
  { path: "/cybersecurity-company-lagos", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services",                   priority: 0.9,  changeFrequency: "weekly"  },
  ...SERVICES.map(s => ({ path: `/services/${s.slug}`, priority: 0.85, changeFrequency: "monthly" as Freq })),
  { path: "/about",                      priority: 0.8,  changeFrequency: "monthly" },
  { path: "/contact",                    priority: 0.8,  changeFrequency: "monthly" },
  { path: "/products",                   priority: 0.8,  changeFrequency: "monthly" },
  { path: "/projects",                   priority: 0.75, changeFrequency: "weekly"  },
  { path: "/projects/almond-gavel-rent-tracker", priority: 0.7, changeFrequency: "monthly" },
  { path: "/insights",                   priority: 0.75, changeFrequency: "weekly"  },
  ...INSIGHTS.map(a => ({ path: `/insights/${a.slug}`, priority: 0.7, changeFrequency: "monthly" as Freq })),
  { path: "/faq",                        priority: 0.7,  changeFrequency: "monthly" },
  { path: "/team",                       priority: 0.6,  changeFrequency: "monthly" },
  { path: "/careers",                    priority: 0.5,  changeFrequency: "monthly" },
  { path: "/privacy",                    priority: 0.2,  changeFrequency: "yearly"  },
  { path: "/terms",                      priority: 0.2,  changeFrequency: "yearly"  },
  { path: "/cookies",                    priority: 0.2,  changeFrequency: "yearly"  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
