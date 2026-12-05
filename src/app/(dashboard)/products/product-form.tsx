import { PRODUCT_STATUSES, type Product } from "@/lib/types";

export function ProductForm({
  action,
  product,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  product?: Product;
  submitLabel: string;
}) {
  return (
    <form
      action={action}
      className="max-w-xl space-y-5 rounded-2xl border border-border bg-surface p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Slug" name="slug" defaultValue={product?.slug} required />
        <Field label="Nama" name="name" defaultValue={product?.name} required />
      </div>

      <Field
        label="Tagline"
        name="tagline"
        defaultValue={product?.tagline}
        required
      />

      <div className="space-y-1.5">
        <label
          htmlFor="description"
          className="text-sm font-medium text-foreground"
        >
          Deskripsi
        </label>
        <textarea
          id="description"
          name="description"
          defaultValue={product?.description}
          required
          rows={3}
          className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="status"
            className="text-sm font-medium text-foreground"
          >
            Status
          </label>
          <select
            id="status"
            name="status"
            defaultValue={product?.status ?? "COMING_SOON"}
            className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
          >
            {PRODUCT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
        <Field
          label="Urutan tampil"
          name="sortOrder"
          type="number"
          defaultValue={product?.sortOrder ?? 0}
        />
      </div>

      <Field
        label="URL produk"
        name="url"
        type="url"
        defaultValue={product?.url ?? ""}
      />

      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
        <input
          type="checkbox"
          name="isActive"
          defaultChecked={product?.isActive ?? true}
          className="h-4 w-4 rounded border-border accent-blue-600"
        />
        Tampilkan di halaman depan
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
