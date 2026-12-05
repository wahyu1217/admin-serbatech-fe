"use server";

import { revalidatePath } from "next/cache";
import { adminApi } from "@/lib/admin-api";
import type { PageContent } from "@/lib/types";

export async function upsertPageContent(
  pageKey: string,
  formData: FormData,
): Promise<void> {
  await adminApi<PageContent>(`/page-contents/${pageKey}`, {
    method: "PUT",
    body: {
      title: String(formData.get("title") ?? "").trim(),
      metaDescription: String(formData.get("metaDescription") ?? "").trim(),
      heading: String(formData.get("heading") ?? "").trim(),
      intro: String(formData.get("intro") ?? "").trim(),
    },
  });
  revalidatePath("/page-contents");
}
