"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export function GoBackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-outline-variant bg-surface-container-high px-6 py-3 font-semibold text-black transition-all duration-150 hover:bg-surface-container-highest"
    >
      <ArrowLeft className="h-4 w-4" />
      Go Back
    </button>
  );
}
