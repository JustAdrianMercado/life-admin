import { LogOut, Settings } from "lucide-react";
import Link from "next/link";
import { logout } from "@/actions/auth";
import { EventFields, QuickExpenseFields, TaskFields } from "@/components/forms";
import { Logo } from "@/components/logo";
import { BottomNav, SideNav } from "@/components/nav";
import { QuickAddProvider } from "@/components/quick-add";
import { ToastProvider } from "@/components/toast";
import { buttonClass } from "@/components/ui";
import { requireAuth } from "@/lib/auth";
import { todayISO } from "@/lib/dates";
import { getAccountOptions, getCategories, getLastPaymentChoice, getSettings } from "@/lib/data";
import { getExchangeRates, suggestedRates } from "@/lib/exchange";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: LayoutProps<"/">) {
  await requireAuth();
  // Datos del botón + (gasto rápido), disponible en todas las páginas.
  const [settings, categories, accounts, lastPayment, exchange] = await Promise.all([
    getSettings(),
    getCategories(),
    getAccountOptions(),
    getLastPaymentChoice(),
    getExchangeRates(),
  ]);
  const today = todayISO(settings.timezone);
  const forms = {
    gasto: (
      <QuickExpenseFields
        categories={categories}
        settings={settings}
        rates={suggestedRates(exchange, settings)}
        today={today}
        accounts={accounts}
        lastPayment={lastPayment}
      />
    ),
    evento: <EventFields categories={categories} date={today} />,
    pendiente: <TaskFields categories={categories} />,
  };

  return (
    <ToastProvider>
      <QuickAddProvider forms={forms}>
        <div className="mx-auto flex min-h-screen max-w-6xl">
          <aside className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col justify-between overflow-y-auto border-r border-border px-3 py-6 md:flex">
            <div>
              <Link href="/" className="mb-6 flex px-2" aria-label="Inicio">
                <Logo size={36} subtitle />
              </Link>
              <SideNav />
            </div>
            <form action={logout} className="mt-4">
              <button className={`${buttonClass("ghost")} w-full justify-start`}>
                <LogOut size={16} /> Salir
              </button>
            </form>
          </aside>
          <div className="min-w-0 flex-1">
            {/* Barra de arriba en el celular: logo y acceso directo a Ajustes. */}
            <header className="sticky top-0 z-20 border-b border-border/60 bg-bg/85 pt-[env(safe-area-inset-top)] backdrop-blur md:hidden">
              <div className="flex h-14 items-center justify-between px-4">
                <Link href="/" aria-label="Inicio">
                  <Logo size={30} />
                </Link>
                <Link href="/ajustes" className={buttonClass("ghost", "sm")} aria-label="Ajustes">
                  <Settings size={18} />
                </Link>
              </div>
            </header>
            <main className="px-4 pt-4 pb-28 sm:px-6 md:pt-6 md:pb-10 lg:px-10">{children}</main>
          </div>
          <BottomNav />
        </div>
      </QuickAddProvider>
    </ToastProvider>
  );
}
