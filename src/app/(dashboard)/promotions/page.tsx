import Link from "next/link";
import { Plus } from "lucide-react";
import { Topbar } from "@/components/topbar";
import { adminApi } from "@/lib/admin-api";
import type { Promotion } from "@/lib/types";
import { ToggleActiveButton } from "./toggle-active-button";

export default async function PromotionsPage() {
  const promotions = await adminApi<Promotion[]>("/promotions");

  return (
    <>
      <Topbar
        title="Banner & Popup"
        description="Atur banner beranda dan popup iklan (muncul sekali per hari lewat cookie)"
      />
      <main className="min-w-0 flex-1 space-y-4 p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted">{promotions.length} promosi</p>
          <Link
            href="/promotions/new"
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Buat Promosi
          </Link>
        </div>

        <div className="space-y-3">
          {promotions.map((promo) => (
            <div
              key={promo.id}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/promotions/${promo.id}`}
                    className="font-medium text-foreground hover:underline"
                  >
                    {promo.title}
                  </Link>
                  <span className="rounded-full bg-background px-2.5 py-0.5 text-xs font-medium text-muted">
                    {promo.placement === "POPUP" ? "Popup" : "Banner"}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      promo.isActive
                        ? "bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-400"
                        : "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400"
                    }`}
                  >
                    {promo.isActive ? "Aktif" : "Nonaktif"}
                  </span>
                </div>
                <p className="mt-1 line-clamp-1 text-sm text-muted">
                  {promo.body}
                </p>
              </div>
              <ToggleActiveButton id={promo.id} isActive={promo.isActive} />
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
