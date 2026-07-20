import { PageShell } from "@/components/layout/page-shell";
import { ProductsHeroSection } from "@/components/sections/products/products-hero-section";
import { ProductsGridSection } from "@/components/sections/products/products-grid-section";
import { buildMetadata } from "@/lib/site-metadata";

export const metadata = buildMetadata(
  "Products | JEOSWAP",
  "Explore JEOSWAP's four energy products — E-Rickshaw Lithium Battery, Battery Swapping System, BLDC Fan, and Home Inverter System. Built for India's drivers, households, and dealers."
);

export default function ProductsPage() {
  return (
    <PageShell>
      <ProductsHeroSection />
      <ProductsGridSection />
    </PageShell>
  );
}
