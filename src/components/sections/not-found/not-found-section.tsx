import { Compass, Home } from "lucide-react";
import { notFoundContent } from "@/data/not-found";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { GoBackButton } from "./go-back-button";

export function NotFoundSection() {
  return (
    <main className="relative flex min-h-[calc(100vh-10rem)] items-center overflow-hidden px-6 py-20">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-40">
        <div className="absolute top-[10%] left-[5%] h-96 w-96 rounded-full bg-[#dae2fd]/30 blur-[120px]" />
        <div className="absolute right-[5%] bottom-[10%] h-[32rem] w-[32rem] rounded-full bg-[#7ffc97]/20 blur-[150px]" />
      </div>

      <Container className="flex w-full flex-col items-center justify-between gap-12 md:flex-row">
        <div className="order-2 flex-1 text-center md:order-1 md:text-left">
          <span className="mb-4 block text-sm font-bold uppercase tracking-widest text-[#006e2d]">
            {notFoundContent.eyebrow}
          </span>
          <h1 className="font-headline mb-6 text-5xl font-extrabold tracking-tight text-black md:text-6xl">
            {notFoundContent.title}
          </h1>
          <p className="mb-10 max-w-md text-xl text-[#7c839b]">
            {notFoundContent.description}
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
            <ButtonLink
              href={notFoundContent.primaryCta.href}
              variant="primary"
              size="lg"
              className="gap-2 shadow-lg"
            >
              <Home className="h-4 w-4" />
              {notFoundContent.primaryCta.label}
            </ButtonLink>
            <GoBackButton />
          </div>
        </div>

        <div className="order-1 flex flex-1 justify-center md:order-2">
          <div className="relative">
            <div className="relative flex h-64 w-64 items-center justify-center overflow-hidden rounded-full bg-white shadow-2xl md:h-80 md:w-80">
              <div className="absolute inset-0 bg-gradient-to-tr from-secondary-container/20 to-transparent" />
              <Compass className="h-[120px] w-[120px] text-black opacity-90 md:h-[160px] md:w-[160px]" />
              <div className="absolute -top-4 -right-4 h-11 w-11 rounded-full bg-[#7ffc97] shadow-md" />
              <div className="absolute bottom-10 -left-6 h-16 w-16 rotate-12 rounded-xl border border-outline-variant bg-[#dae2fd] shadow-sm" />
            </div>
            <div className="absolute -bottom-6 left-1/2 h-4 w-48 -translate-x-1/2 rounded-full bg-black/5 blur-xl" />
          </div>
        </div>
      </Container>
    </main>
  );
}
