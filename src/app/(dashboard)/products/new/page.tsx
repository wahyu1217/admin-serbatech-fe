import { Topbar } from "@/components/topbar";
import { createProduct } from "@/lib/actions/products";
import { ProductForm } from "../product-form";

export default function NewProductPage() {
  return (
    <>
      <Topbar title="Tambah Produk" />
      <main className="min-w-0 flex-1 p-6">
        <ProductForm action={createProduct} submitLabel="Buat Produk" />
      </main>
    </>
  );
}
