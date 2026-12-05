import { Topbar } from "@/components/topbar";
import { adminApi } from "@/lib/admin-api";
import type { Product, Promotion } from "@/lib/types";

export default async function DashboardHomePage() {
  const [products, promotions] = await Promise.all([
    adminApi<Product[]>("/products"),
    adminApi<Promotion[]>("/promotions"),
  ]);

  const activeProducts = products.filter((p) => p.isActive).length;
  const activePromotions = promotions.filter((p) => p.isActive).length;

  const stats = [
    { label: "Total Produk", value: products.length },
    { label: "Produk Aktif", value: activeProducts },
    { label: "Total Promosi", value: promotions.length },
    { label: "Promosi Aktif", value: activePromotions },
  ];

  return (
    <>
      <Topbar
        title="Ringkasan"
        description="Kondisi konten Serbatech saat ini"
      />
      <main className="min-w-0 flex-1 space-y-4 p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-surface p-5"
            >
              <p className="text-sm text-muted">{stat.label}</p>
              <p className="mt-1 text-2xl font-bold text-foreground">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
