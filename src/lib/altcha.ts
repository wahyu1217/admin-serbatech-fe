/** Altcha hanya aktif kalau env ini "true" — default nonaktif. */
export const ALTCHA_ENABLED = process.env.ALTCHA_ENABLED === "true";

export const ALTCHA_SECRET = (() => {
  if (!ALTCHA_ENABLED) return "";
  const value = process.env.ALTCHA_SECRET;
  if (!value)
    throw new Error("ALTCHA_SECRET wajib diisi saat ALTCHA_ENABLED=true");
  return value;
})();
