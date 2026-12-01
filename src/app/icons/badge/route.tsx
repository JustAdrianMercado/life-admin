import { ImageResponse } from "next/og";
import { KipuGlyph } from "@/components/logo";

export const dynamic = "force-static";

// Ícono chico de las notificaciones en Android: solo la silueta, blanca sobre transparente.
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <KipuGlyph size={88} color="#ffffff" />
      </div>
    ),
    { width: 96, height: 96 },
  );
}
