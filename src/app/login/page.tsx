import type { Metadata } from "next";
import { LogoMark } from "@/components/logo";
import { BRAND } from "@/lib/brand";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Entrar" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { next } = await searchParams;
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-4">
      {/* Resplandor suave con los colores de la marca. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-25 dark:opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(40rem 28rem at 15% 0%, var(--brand-from), transparent 70%), radial-gradient(36rem 26rem at 90% 100%, var(--brand-to), transparent 70%)",
        }}
      />
      <div className="relative w-full max-w-sm">
        <div className="rounded-3xl border border-border bg-surface p-7 shadow-xl shadow-black/5">
          <div className="mb-7 flex flex-col items-center gap-3 text-center">
            <LogoMark size={56} className="shadow-[0_10px_24px_-8px_rgb(79_70_229/0.6)]" />
            <div>
              <h1 className="text-xl font-semibold tracking-tight">{BRAND.name}</h1>
              <p className="text-sm text-muted">{BRAND.tagline}</p>
            </div>
          </div>
          <LoginForm next={typeof next === "string" ? next : "/"} />
        </div>
        <p className="mt-5 text-center text-xs text-muted">Gastos · Cuentas · Agenda · Hábitos</p>
      </div>
    </main>
  );
}
