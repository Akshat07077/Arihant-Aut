import { CoreServices } from "@/components/sections/core-services";
import { GetInTouch } from "@/components/sections/get-in-touch";
import { Hero } from "@/components/sections/hero";
import { LeadersWorkflow } from "@/components/sections/leaders-workflow";
import { ProjectsShowcase } from "@/components/sections/projects-showcase";
import { TestimonialsSlider } from "@/components/sections/testimonials-slider";
import { WhoWeAre } from "@/components/sections/who-we-are";

export default function Home() {
  return (
    <main>
      <Hero />
      <WhoWeAre />
      <CoreServices />
      <LeadersWorkflow />
      <ProjectsShowcase />
      <TestimonialsSlider />
      <GetInTouch />
    </main>
  );
}
