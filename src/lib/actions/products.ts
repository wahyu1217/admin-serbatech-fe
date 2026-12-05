"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminApi } from "@/lib/admin-api";
import type { Product, ProductStatus } from "@/lib/types";

function parseProductForm(formData: FormData) {
  return {
    slug: String(formData.get("slug") ?? "").trim(),
    name: String(formData.get("name") ?? "").trim(),
    tagline: String(formData.get("tagline") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    status: String(formData.get("status") ?? "COMING_SOON") as ProductStatus,
    url: String(formData.get("url") ?? "").trim() || undefined,
    sortOrder: Number(formData.get("sortOrder") ?? 0),
    isActive: formData.get("isActive") === "on",
  };
}

export async function createProduct(formData: FormData): Promise<void> {
  await adminApi<Product>("/products", {
    method: "POST",
    body: parseProductForm(formData),
  });
  revalidatePath("/products");
  redirect("/products");
}

export async function updateProduct(
  id: string,
  formData: FormData,
): Promise<void> {
  await adminApi<Product>(`/products/${id}`, {
    method: "PATCH",
    body: parseProductForm(formData),
  });
  revalidatePath("/products");
  redirect("/products");
}

export async function toggleProductActive(
  id: string,
  nextActive: boolean,
): Promise<void> {
  await adminApi<Product>(`/products/${id}`, {
    method: "PATCH",
    body: { isActive: nextActive },
  });
  revalidatePath("/products");
}

export async function deleteProduct(id: string): Promise<void> {
  await adminApi<void>(`/products/${id}`, { method: "DELETE" });
  revalidatePath("/products");
  redirect("/products");
}
