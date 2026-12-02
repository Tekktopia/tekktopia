import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ProjectsPage from "@/components/projects/ProjectsPage";

export const metadata: Metadata = pageMetadata({
  title: "Projects — Software Built in Lagos, Nigeria",
  description:
    "Projects delivered by Tekktopia, a Lagos software and IT company: e-commerce platforms, fintech apps, cloud migrations and AI solutions for clients in Nigeria, Africa and Europe.",
  path: "/projects",
});

export default function Page() {
  return <ProjectsPage />;
}
