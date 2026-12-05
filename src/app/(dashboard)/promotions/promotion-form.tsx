import { PROMOTION_PLACEMENTS, type Promotion } from "@/lib/types";

export function PromotionForm({
  action,
  promotion,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  promotion?: Promotion;
  submitLabel: string;
}) {
  return (
    <form
      action={action}
      className="max-w-xl space-y-5 rounded-2xl border border-border bg-surface p-6"
    >
      <div className="space-y-1.5">
        <label
          htmlFor="placement"
          className="text-sm font-medium text-foreground"
        >
          Tampil di
        </label>
        <select
          id="placement"
          name="placement"
          defaultValue={promotion?.placement ?? "POPUP"}
          className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
        >
          {PROMOTION_PLACEMENTS.map((placement) => (
            <option key={placement} value={placement}>
              {placement === "POPUP"
                ? "Popup (muncul 1x per hari)"
                : "Banner beranda"}
            </option>
          ))}
        </select>
      </div>

      <Field
        label="Judul"
        name="title"
        defaultValue={promotion?.title}
        required
      />

      <div className="space-y-1.5">
        <label htmlFor="body" className="text-sm font-medium text-foreground">
          Isi pesan
        </label>
        <textarea
          id="body"
          name="body"
          defaultValue={promotion?.body}
          required
          rows={3}
          className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Label tombol"
          name="ctaLabel"
          defaultValue={promotion?.ctaLabel ?? ""}
        />
        <Field
          label="URL tujuan"
          name="ctaUrl"
          type="url"
          defaultValue={promotion?.ctaUrl ?? ""}
        />
      </div>

      <Field
        label="Urutan tampil"
        name="sortOrder"
        type="number"
        defaultValue={promotion?.sortOrder ?? 0}
      />

      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
        <input
          type="checkbox"
          name="isActive"
          defaultChecked={promotion?.isActive ?? true}
          className="h-4 w-4 rounded border-border accent-blue-600"
        />
        Aktifkan promosi ini
      </label>

      <button
        type="submit"
        className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        {submitLabel}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  defaultValue,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={name} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
      />
    </div>
  );
}
