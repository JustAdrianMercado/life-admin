import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/logo";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

// Pestaña del navegador, manifest (purpose "any"), atajos y notificaciones.
export default function Icon() {
  return new ImageResponse(<LogoMark size={size.width} />, size);
}
