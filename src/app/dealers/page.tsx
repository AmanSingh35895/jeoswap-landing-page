import { PageShell } from "@/components/layout/page-shell";
import { DealersHeroSection } from "@/components/sections/dealers/dealers-hero-section";
import { DealerBenefitsSection } from "@/components/sections/dealers/dealer-benefits-section";
import { DealerApplicationSection } from "@/components/sections/dealers/dealer-application-section";
import { buildMetadata } from "@/lib/site-metadata";

export const metadata = buildMetadata(
  "Become a Dealer | JEOSWAP",
  "Join JEOSWAP's dealer network and earn up to 45% net revenue share by hosting India's smart battery swapping infrastructure."
);

export default function DealersPage() {
  return (
    <PageShell>
      <DealersHeroSection />
      <DealerBenefitsSection />
      <DealerApplicationSection />
    </PageShell>
  );
}
