import { EarlyAccessHeroSection } from "@/components/sections/early-access/early-access-hero-section";
import { FoundingPerksSection } from "@/components/sections/early-access/founding-perks-section";
import { RolloutStatusSection } from "@/components/sections/early-access/rollout-status-section";
import { PageShell } from "@/components/layout/page-shell";
import { buildMetadata } from "@/lib/site-metadata";

export const metadata = buildMetadata(
  "Get VIP Early Access",
  "Join the JEOSWAP waitlist and get priority access to India's smart energy ecosystem — exclusive discounts on our newest Lithium Batteries, Inverters, and BLDC Fans."
);

export default function EarlyAccessPage() {
  return (
    <PageShell>
      <EarlyAccessHeroSection />
      <FoundingPerksSection />
      <RolloutStatusSection />
    </PageShell>
  );
}
