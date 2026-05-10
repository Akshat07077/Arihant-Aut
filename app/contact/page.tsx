import { ContactSection } from "@/components/sections/contact-section";

export default function ContactPage() {
  return (
    <div className="bg-aa-search-bg/40">
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6">
        <h1 id="quote" className="text-3xl font-bold text-aa-blue">
          Contact Us
        </h1>
        <p className="mt-2 text-aa-muted">
          Request a quote or reach out to our team.
        </p>
      </div>
      <ContactSection />
    </div>
  );
}
