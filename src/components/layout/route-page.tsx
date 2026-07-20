import type { ReactNode } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { Container } from "@/components/ui/container";
import { PageIntro } from "@/components/ui/page-intro";

type RoutePageProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function RoutePage({
  eyebrow,
  title,
  description,
  children,
}: RoutePageProps) {
  return (
    <PageShell>
      <section className="bg-slate-50 py-20">
        <Container>
          <PageIntro
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
        </Container>
      </section>
      <section className="bg-white py-16">
        <Container>{children}</Container>
      </section>
    </PageShell>
  );
}
