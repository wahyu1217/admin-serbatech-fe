import Link from "next/link";
import { Plus } from "lucide-react";
import { Topbar } from "@/components/topbar";
import { adminApi } from "@/lib/admin-api";
import type { Product } from "@/lib/types";
import { ToggleActiveButton } from "./toggle-active-button";

export default async function ProductsPage() {
  const products = await adminApi<Product[]>("/products");
  const sorted = [...products].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <>
      <Topbar
        title="Produk"
        description="Kelola produk yang ditampilkan di halaman depan"
      />
      <main className="min-w-0 flex-1 space-y-4 p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted">{products.length} produk</p>
          <Link
            href="/products/new"
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Tambah Produk
          </Link>
        </div>

        <div className="space-y-3">
          {sorted.map((product) => (
            <div
              key={product.id}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/products/${product.id}`}
                    className="font-medium text-foreground hover:underline"
                  >
                    {product.name}
                  </Link>
                  <span className="rounded-full bg-background px-2.5 py-0.5 text-xs font-medium text-muted">
                    {product.status}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      product.isActive
                        ? "bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-400"
                        : "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400"
                    }`}
                  >
                    {product.isActive ? "Aktif" : "Nonaktif"}
                  </span>
                </div>
                <p className="mt-1 truncate text-sm text-muted">
                  {product.tagline}
                </p>
              </div>
              <ToggleActiveButton id={product.id} isActive={product.isActive} />
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
