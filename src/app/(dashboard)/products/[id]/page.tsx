import { Topbar } from "@/components/topbar";
import { adminApi } from "@/lib/admin-api";
import { deleteProduct, updateProduct } from "@/lib/actions/products";
import type { Product } from "@/lib/types";
import { ProductForm } from "../product-form";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await adminApi<Product>(`/products/${id}`);
  const updateWithId = updateProduct.bind(null, id);
  const deleteWithId = deleteProduct.bind(null, id);

  return (
    <>
      <Topbar title={`Ubah: ${product.name}`} />
      <main className="min-w-0 flex-1 space-y-4 p-6">
        <ProductForm
          action={updateWithId}
          product={product}
          submitLabel="Simpan Perubahan"
        />
        <form action={deleteWithId} className="max-w-xl">
          <button
            type="submit"
            className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950/40"
          >
            Hapus Produk
          </button>
        </form>
      </main>
    </>
  );
}
