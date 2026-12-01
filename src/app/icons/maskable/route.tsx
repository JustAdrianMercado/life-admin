import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/logo";

export const dynamic = "force-static";

// Ícono adaptable de Android: a sangre completa y con el glifo dentro de la zona segura (el 80 % central).
export function GET() {
  return new ImageResponse(<LogoMark size={512} radius={0} glyph={0.5} />, { width: 512, height: 512 });
}
