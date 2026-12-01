// Marca de la app. Los colores se repiten en globals.css (--brand-from / --brand-to) y en brand/*.svg.
export const BRAND = {
  name: "Admin",
  tagline: "Tu panel personal",
  from: "#4f46e5",
  to: "#7c3aed",
} as const;

export const BRAND_GRADIENT = `linear-gradient(135deg, ${BRAND.from}, ${BRAND.to})`;
