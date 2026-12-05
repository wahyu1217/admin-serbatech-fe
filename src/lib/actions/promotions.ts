"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminApi } from "@/lib/admin-api";
import type { Promotion, PromotionPlacement } from "@/lib/types";

function parsePromotionForm(formData: FormData) {
  return {
    placement: String(
      formData.get("placement") ?? "POPUP",
    ) as PromotionPlacement,
    title: String(formData.get("title") ?? "").trim(),
    body: String(formData.get("body") ?? "").trim(),
    ctaLabel: String(formData.get("ctaLabel") ?? "").trim() || undefined,
    ctaUrl: String(formData.get("ctaUrl") ?? "").trim() || undefined,
    isActive: formData.get("isActive") === "on",
    sortOrder: Number(formData.get("sortOrder") ?? 0),
  };
}

export async function createPromotion(formData: FormData): Promise<void> {
  await adminApi<Promotion>("/promotions", {
    method: "POST",
    body: parsePromotionForm(formData),
  });
  revalidatePath("/promotions");
  redirect("/promotions");
}

export async function updatePromotion(
  id: string,
  formData: FormData,
): Promise<void> {
  await adminApi<Promotion>(`/promotions/${id}`, {
    method: "PATCH",
    body: parsePromotionForm(formData),
  });
  revalidatePath("/promotions");
  redirect("/promotions");
}

export async function togglePromotionActive(
  id: string,
  nextActive: boolean,
): Promise<void> {
  await adminApi<Promotion>(`/promotions/${id}`, {
    method: "PATCH",
    body: { isActive: nextActive },
  });
  revalidatePath("/promotions");
}

export async function deletePromotion(id: string): Promise<void> {
  await adminApi<void>(`/promotions/${id}`, { method: "DELETE" });
  revalidatePath("/promotions");
  redirect("/promotions");
}
