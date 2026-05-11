import { ArchitectureOfEfficiency } from "@/components/sections/architecture-of-efficiency";
import { CustomizedControlPanels } from "@/components/sections/customized-control-panels";
import { IndustrialExcellence } from "@/components/sections/industrial-excellence";
import { ServicesHero } from "@/components/sections/services-hero";
import { ServicesReadyCta } from "@/components/sections/services-ready-cta";

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <IndustrialExcellence />
      <CustomizedControlPanels />
      <ArchitectureOfEfficiency />
      <ServicesReadyCta />
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6">
        <p className="text-aa-muted">Additional services content coming soon.</p>
      </div>
    </main>
  );
}
