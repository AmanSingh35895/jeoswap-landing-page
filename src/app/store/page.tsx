import { PageShell } from "@/components/layout/page-shell";
import { StoreHeroSection } from "@/components/sections/store/store-hero-section";
import { StoreProductsSection } from "@/components/sections/store/store-products-section";
import { StoreCtaSection } from "@/components/sections/store/store-cta-section";
import { buildMetadata } from "@/lib/site-metadata";

export const metadata = buildMetadata(
  "Store",
  "Shop smart energy products direct from JEOSWAP — BLDC fans, home inverters, and e-rickshaw lithium batteries for Indian homes and businesses."
);

export default function StorePage() {
  return (
    <PageShell>
      <StoreHeroSection />
      <StoreProductsSection />
      <StoreCtaSection />
    </PageShell>
  );
}
