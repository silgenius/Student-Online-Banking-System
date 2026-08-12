"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BackButton({
  fallbackHref,
}: {
  fallbackHref?: string;
}) {
  const router = useRouter();

  return (
    <button
      onClick={() => (fallbackHref ? router.push(fallbackHref) : router.back())}
      className="flex items-center gap-1 text-sm text-slate hover:text-ink mb-4"
    >
      <ChevronLeft size={18} />
      Back
    </button>
  );
}
