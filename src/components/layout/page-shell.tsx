import type { ReactNode } from "react";
type PageShellProps = { children: ReactNode };
export function PageShell({ children }: PageShellProps) {
  return <main className="min-h-screen bg-[#F5F2EA] text-[#1A1A1A]">{children}</main>;
}
