import { Topbar } from "@/components/topbar";
import { adminApi } from "@/lib/admin-api";
import { deletePromotion, updatePromotion } from "@/lib/actions/promotions";
import type { Promotion } from "@/lib/types";
import { PromotionForm } from "../promotion-form";

export default async function EditPromotionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const promotion = await adminApi<Promotion>(`/promotions/${id}`);
  const updateWithId = updatePromotion.bind(null, id);
  const deleteWithId = deletePromotion.bind(null, id);

  return (
    <>
      <Topbar title={`Ubah: ${promotion.title}`} />
      <main className="min-w-0 flex-1 space-y-4 p-6">
        <PromotionForm
          action={updateWithId}
          promotion={promotion}
          submitLabel="Simpan Perubahan"
        />
        <form action={deleteWithId} className="max-w-xl">
          <button
            type="submit"
            className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950/40"
          >
            Hapus Promosi
          </button>
        </form>
      </main>
    </>
  );
}
