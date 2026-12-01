import type { CSSProperties } from "react";
import { BRAND, BRAND_GRADIENT } from "@/lib/brand";

/*
 * El logo es un kipu (khipu): la cuerda con nudos que los incas usaban para llevar cuentas y calendario.
 * Una cuerda principal y tres hilos de distinto largo con nudos, que también se leen como un gráfico de barras.
 * Solo usa estilos en línea para que sirva igual en la página y en ImageResponse (íconos de la app).
 * Si cambias la geometría, actualiza también brand/logo-glyph.svg y brand/logo-mark.svg.
 */
export function KipuGlyph({
  size = 24,
  color = "currentColor",
  className,
  style,
}: {
  size?: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden className={className} style={style}>
      <path d="M3 5.25Q12 6.75 21 5.25" stroke={color} strokeWidth={2.5} strokeLinecap="round" />
      <path d="M6.5 5.7V14M12 6V18M17.5 5.7V11" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <circle cx="6.5" cy="14" r="2.2" fill={color} />
      <circle cx="12" cy="11.5" r="1.6" fill={color} />
      <circle cx="12" cy="18" r="2.2" fill={color} />
      <circle cx="17.5" cy="11" r="2.2" fill={color} />
    </svg>
  );
}

/** El glifo blanco sobre el cuadro con el degradado de la marca. `radius` y `glyph` son fracciones del tamaño. */
export function LogoMark({
  size = 32,
  radius = 0.28,
  glyph = 0.66,
  className,
}: {
  size?: number;
  radius?: number;
  glyph?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={className}
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: size * radius,
        backgroundImage: BRAND_GRADIENT,
      }}
    >
      <KipuGlyph size={Math.round(size * glyph)} color="#ffffff" />
    </div>
  );
}

/** Logo con el nombre, para el menú, la barra del celular y el login. */
export function Logo({ size = 32, subtitle = false }: { size?: number; subtitle?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={size} className="shadow-sm" />
      <span className="flex flex-col leading-tight">
        <span className="font-semibold tracking-tight">{BRAND.name}</span>
        {subtitle && <span className="text-xs text-muted">{BRAND.tagline}</span>}
      </span>
    </span>
  );
}
