import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ProjectsPage from "@/components/projects/ProjectsPage";

export const metadata: Metadata = pageMetadata({
  title: "Projects — Software Built in Lagos, Nigeria",
  description:
    "Real projects by Tekktopia, a Lagos software and IT company: web apps, booking platforms, websites and business tools for clients in Nigeria and Canada.",
  path: "/projects",
});

export default function Page() {
  return <ProjectsPage />;
}
