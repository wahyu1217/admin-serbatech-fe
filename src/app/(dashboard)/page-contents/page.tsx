import { Topbar } from "@/components/topbar";
import { adminApi, AdminApiError } from "@/lib/admin-api";
import { upsertPageContent } from "@/lib/actions/page-contents";
import type { PageContent } from "@/lib/types";

/** Halaman statis yang kontennya bisa diubah lewat CMS. Tambah di sini saat ada halaman baru. */
const MANAGED_PAGES = [{ key: "help", label: "Bantuan / Tanya Jawab (QnA)" }];

async function fetchPageContent(key: string): Promise<PageContent | null> {
  try {
    return await adminApi<PageContent>(`/page-contents/${key}`);
  } catch (error) {
    if (error instanceof AdminApiError && error.status === 404) return null;
    throw error;
  }
}

export default async function PageContentsPage() {
  const pages = await Promise.all(
    MANAGED_PAGES.map(async (page) => ({
      ...page,
      content: await fetchPageContent(page.key),
    })),
  );

  return (
    <>
      <Topbar
        title="Konten Halaman"
        description="Judul dan deskripsi SEO untuk halaman statis"
      />
      <main className="min-w-0 flex-1 space-y-6 p-6">
        {pages.map((page) => {
          const action = upsertPageContent.bind(null, page.key);
          return (
            <form
              key={page.key}
              action={action}
              className="max-w-xl space-y-5 rounded-2xl border border-border bg-surface p-6"
            >
              <h2 className="font-semibold text-foreground">{page.label}</h2>

              <Field
                label="Judul (tab browser & SEO)"
                name="title"
                defaultValue={page.content?.title}
                required
              />
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-foreground">
                  Meta deskripsi (SEO, maks 160 karakter)
                </label>
                <textarea
                  name="metaDescription"
                  defaultValue={page.content?.metaDescription}
                  required
                  maxLength={160}
                  rows={2}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
                />
              </div>
              <Field
                label="Judul tampil (H1)"
                name="heading"
                defaultValue={page.content?.heading}
                required
              />
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-foreground">
                  Kalimat pembuka
                </label>
                <textarea
                  name="intro"
                  defaultValue={page.content?.intro}
                  required
                  rows={2}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Simpan
              </button>
            </form>
          );
        })}
      </main>
    </>
  );
}

function Field({
  label,
  name,
  defaultValue,
  required,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <input
        name={name}
        defaultValue={defaultValue}
        required={required}
        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
      />
    </div>
  );
}
