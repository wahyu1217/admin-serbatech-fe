function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (!value) throw new Error(`Variabel lingkungan ${name} wajib diisi`);
  return value;
}

export const env = {
  /** Alamat admin-serbatech-be (backend khusus admin), bukan serbatech-be publik. */
  ADMIN_API_URL: required("ADMIN_API_URL", "http://localhost:3003"),
};
