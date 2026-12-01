import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// A sangre completa: iOS recorta las esquinas solo y rellena de negro lo transparente.
export default function AppleIcon() {
  return new ImageResponse(<LogoMark size={size.width} radius={0} glyph={0.6} />, size);
}
