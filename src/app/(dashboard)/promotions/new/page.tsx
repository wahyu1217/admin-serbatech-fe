import { Topbar } from "@/components/topbar";
import { createPromotion } from "@/lib/actions/promotions";
import { PromotionForm } from "../promotion-form";

export default function NewPromotionPage() {
  return (
    <>
      <Topbar title="Buat Promosi" />
      <main className="min-w-0 flex-1 p-6">
        <PromotionForm action={createPromotion} submitLabel="Buat Promosi" />
      </main>
    </>
  );
}
