import { PageShell } from "@/components/layout/page-shell";
import { LegalResourcesSection } from "@/components/sections/legal/legal-resources-section";
import { buildMetadata } from "@/lib/site-metadata";

export const metadata = buildMetadata(
  "Legal",
  "Privacy policy, terms of service, and cookie policy for Jeoswap."
);

export default function LegalPage() {
  return (
    <PageShell>
      <LegalResourcesSection />
    </PageShell>
  );
}
