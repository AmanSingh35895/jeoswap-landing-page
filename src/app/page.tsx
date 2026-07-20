import { PageShell } from "@/components/layout/page-shell";
import { HomeHeroSection } from "@/components/sections/home/home-hero-section";
import { TrustRibbon } from "@/components/sections/home/trust-ribbon";
import { ProductSliderSection } from "@/components/sections/home/product-slider-section";
import { SwapExplainerSection } from "@/components/sections/home/swap-explainer-section";
import { AppShowcaseSection } from "@/components/sections/home/app-showcase-section";
import { TestimonialsSection } from "@/components/sections/home/testimonials-section";
import { DealersPromoSection } from "@/components/sections/home/dealers-promo-section";
import { ContactCtaSection } from "@/components/sections/home/contact-cta-section";

export default function Home() {
  return (
    <PageShell>
      <HomeHeroSection />
      <TrustRibbon />
      <ProductSliderSection />
      <SwapExplainerSection />
      <AppShowcaseSection />
      <TestimonialsSection />
      <DealersPromoSection />
      <ContactCtaSection />
    </PageShell>
  );
}
