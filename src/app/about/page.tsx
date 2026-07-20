import { PageShell } from "@/components/layout/page-shell";
import { AboutHeroSection } from "@/components/sections/about/about-hero-section";
import { VisionMissionSection } from "@/components/sections/about/vision-mission-section";
import { EcosystemSection } from "@/components/sections/about/ecosystem-section";
import { buildMetadata } from "@/lib/site-metadata";

export const metadata = buildMetadata(
  "About JEOSWAP",
  "Learn how JEOSWAP is ending range anxiety for India's e-rickshaw drivers, fleet operators, and households through lithium battery technology and smart swapping infrastructure."
);

export default function AboutPage() {
  return (
    <PageShell>
      <AboutHeroSection />
      <VisionMissionSection />
      <EcosystemSection />
    </PageShell>
  );
}
