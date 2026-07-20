import { PageShell } from "@/components/layout/page-shell";
import { ContactMainSection } from "@/components/sections/contact/contact-main-section";
import { NetworkFootprintSection } from "@/components/sections/contact/network-footprint-section";
import { buildMetadata } from "@/lib/site-metadata";

export const metadata = buildMetadata(
  "Contact",
  "Reach out to JEOSWAP — India's smart energy and battery swapping ecosystem. Enquiries for dealerships, fleet partnerships, franchises, product questions, and support."
);

export default function ContactPage() {
  return (
    <PageShell>
      <ContactMainSection />
      <NetworkFootprintSection />
    </PageShell>
  );
}
