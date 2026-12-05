"use client";

import { useTransition } from "react";
import { togglePromotionActive } from "@/lib/actions/promotions";

export function ToggleActiveButton({
  id,
  isActive,
}: {
  id: string;
  isActive: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      disabled={isPending}
      onClick={() =>
        startTransition(() => togglePromotionActive(id, !isActive))
      }
      className={`shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition disabled:opacity-50 ${
        isActive
          ? "border border-border text-muted hover:bg-background"
          : "bg-blue-600 text-white hover:bg-blue-700"
      }`}
    >
      {isActive ? "Nonaktifkan" : "Aktifkan"}
    </button>
  );
}
