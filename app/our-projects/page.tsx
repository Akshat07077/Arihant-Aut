import { ProjectsCaseStudies } from "@/components/sections/projects-case-studies";
import { ProjectsConsultationCta } from "@/components/sections/projects-consultation-cta";
import { ProjectsPageHero } from "@/components/sections/projects-page-hero";

export default function OurProjectsPage() {
  return (
    <main>
      <ProjectsPageHero />
      <ProjectsCaseStudies />
      <ProjectsConsultationCta />
    </main>
  );
}
