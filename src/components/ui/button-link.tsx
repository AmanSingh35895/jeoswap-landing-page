import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkVariant = "primary" | "secondary" | "ghost" | "outline-dark" | "dark" | "outline";

type ButtonLinkSize = "sm" | "md" | "lg";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: ButtonLinkVariant;
  size?: ButtonLinkSize;
};

const variantClasses: Record<ButtonLinkVariant, string> = {
  primary: "bg-[#4CAF50] text-white font-medium hover:bg-[#43A047]",
  dark: "bg-[#1A1A1A] text-[#F5F2EA] font-medium hover:bg-[#2A2A28]",
  secondary:
    "border border-[#D8D1C0] text-[#1A1A1A] font-medium hover:bg-[#1A1A1A]/[0.04] hover:border-[#C4BCA8]",
  outline:
    "border border-[#D8D1C0] text-[#1A1A1A] font-medium hover:bg-[#1A1A1A]/[0.04] hover:border-[#C4BCA8]",
  // legacy aliases → warm equivalents
  ghost:
    "border border-[#D8D1C0] text-[#1A1A1A] font-medium hover:bg-[#1A1A1A]/[0.04]",
  "outline-dark":
    "border border-[#D8D1C0] text-[#1A1A1A] font-medium hover:bg-[#1A1A1A]/[0.04]",
};

const sizeClasses: Record<ButtonLinkSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-[15px]",
  lg: "px-6 py-3 text-[15px]",
};

export function ButtonLink({
  href,
  children,
  className = "",
  variant = "primary",
  size = "md",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full transition-colors ${variantClasses[variant]} ${sizeClasses[size]} ${className}`.trim()}
    >
      {children}
    </Link>
  );
}
