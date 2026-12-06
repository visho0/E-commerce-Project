"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bell,
  Calendar,
  CreditCard,
  LayoutDashboard,
  Menu,
  Package,
  Search,
  Store,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { PRODUCTS } from "@/data/mock-products";
import { ADMIN_PAYMENTS, ADMIN_USERS } from "@/data/mock-admin";
import { AdminOverview, type AdminSection } from "./admin-overview";
import { AdminProductsView } from "./admin-products-view";
import { AdminPaymentsView } from "./admin-payments-view";
import { AdminUsersView } from "./admin-users-view";

const NAV_ITEMS: {
  id: AdminSection;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}[] = [
  {
    id: "overview",
    label: "Resumen",
    description: "Métricas generales de ventas, catálogo y actividad",
    icon: LayoutDashboard,
  },
  {
    id: "products",
    label: "Productos",
    description: "Administra catálogo, precios, ofertas flash e inventario",
    icon: Package,
    badge: String(PRODUCTS.length),
  },
  {
    id: "payments",
    label: "Pagos",
    description: "Control de transacciones, estados de cobro y reembolsos",
    icon: CreditCard,
    badge: String(ADMIN_PAYMENTS.length),
  },
  {
    id: "users",
    label: "Usuarios",
    description: "Gestión de clientes, cuentas VIP, roles y accesos",
    icon: Users,
    badge: String(ADMIN_USERS.length),
  },
];

function AdminSidebarNav({
  activeSection,
  onSelect,
}: {
  activeSection: AdminSection;
  onSelect: (section: AdminSection) => void;
}) {
  return (
    <div className="flex h-full flex-col">
      {/* Brand Header */}
      <div className="flex h-16 items-center gap-2.5 border-b border-slate-200/80 px-5">
        <span className="flex size-8 items-center justify-center rounded-lg bg-[#08332e] text-[#2dd4bf] shadow-xs">
          <svg
            viewBox="0 0 24 24"
            className="size-5 fill-current"
            aria-hidden="true"
          >
            <path d="M5 4h14l-2.2 4.2H13.5V20l-4.2-1.8V8.2H5V4z" />
          </svg>
        </span>
        <div className="leading-tight">
          <span className="text-base font-extrabold tracking-tight text-slate-900">
            TechVive
          </span>
          <span className="ml-1.5 rounded-md bg-[#e6f7f5] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#08332e]">
            Admin
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 space-y-1.5 p-3.5">
        <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Gestión Principal
        </p>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#08332e] text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-200/60 hover:text-slate-900"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className={`size-4 ${
                    isActive ? "text-[#2dd4bf]" : "text-slate-500"
                  }`}
                />
                <span>{item.label}</span>
              </span>
              {item.badge && (
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-bold ${
                    isActive
                      ? "bg-white/15 text-[#2dd4bf]"
                      : "bg-slate-200/80 text-slate-700"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Storefront Link & Admin Card */}
      <div className="space-y-3 border-t border-slate-200/80 p-4">
        <div className="rounded-xl bg-[#08332e] p-3.5 text-white">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#2dd4bf]">
            Modo Diseño UI
          </p>
          <p className="mt-1 text-xs leading-relaxed text-teal-100/80">
            Maqueta interactiva de administración sin conexión a base de datos.
          </p>
        </div>

        <Link
          href="/"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 hover:text-[#08332e]"
        >
          <Store className="size-4 text-[#14b8a6]" />
          <span>Volver a la Tienda</span>
        </Link>
      </div>
    </div>
  );
}

export function AdminDashboard() {
  const [activeSection, setActiveSection] = useState<AdminSection>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  const currentNav =
    NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];

  const handleSelectSection = (section: AdminSection) => {
    setActiveSection(section);
    setGlobalSearch("");
    setMobileNavOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200/80 bg-[#f8fafc]">
        <div className="sticky top-0 h-screen">
          <AdminSidebarNav
            activeSection={activeSection}
            onSelect={handleSelectSection}
          />
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
        <SheetContent side="left" className="w-72 bg-[#f8fafc] p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Menú de Administración</SheetTitle>
          </SheetHeader>
          <AdminSidebarNav
            activeSection={activeSection}
            onSelect={handleSelectSection}
          />
        </SheetContent>
      </Sheet>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Sticky Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Abrir menú admin"
              className="inline-flex size-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden cursor-pointer"
            >
              <Menu className="size-4" />
            </button>

            <div>
              <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
                <span>Panel Admin</span>
                <span>/</span>
                <span className="font-semibold text-[#08332e]">
                  {currentNav.label}
                </span>
              </div>
              <h1 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                {currentNav.label}
              </h1>
            </div>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="relative hidden md:flex items-center">
              <Search className="pointer-events-none absolute left-3 size-4 text-slate-400" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder={`Filtrar en ${currentNav.label.toLowerCase()}...`}
                className="h-9 w-56 rounded-full bg-slate-100 pl-9 pr-4 text-xs text-slate-900 placeholder:text-slate-400 outline-none ring-1 ring-transparent focus:bg-white focus:ring-[#14b8a6] transition-all"
              />
            </div>

            <div className="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
              <Calendar className="size-3.5 text-[#14b8a6]" />
              <span>Dic 2026</span>
            </div>

            <Link
              href="/"
              className="inline-flex sm:hidden size-9 items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50"
              aria-label="Volver a la tienda"
            >
              <ArrowLeft className="size-4" />
            </Link>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Notificaciones"
              className="relative rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200/70 cursor-pointer"
            >
              <Bell className="size-4" />
              <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-[#e11d48]" />
            </Button>

            <div className="hidden sm:flex items-center gap-2.5 rounded-full border border-slate-200 bg-white py-1 pl-1.5 pr-3">
              <div className="flex size-7 items-center justify-center rounded-full bg-[#08332e] text-[11px] font-bold text-[#2dd4bf]">
                VM
              </div>
              <div className="leading-tight">
                <p className="text-xs font-bold text-slate-800">Vicente M.</p>
                <p className="text-[10px] text-slate-400">Super Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Section Quick Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-200/70 bg-white px-4 py-2.5 lg:hidden">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSection(item.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#08332e] text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                <Icon className="size-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Section Content */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">{currentNav.description}</p>
            <div className="flex items-center gap-2">
              {activeSection !== "products" && (
                <button
                  type="button"
                  onClick={() => handleSelectSection("products")}
                  className="text-xs font-semibold text-[#08332e] hover:text-[#14b8a6] transition-colors cursor-pointer"
                >
                  Ir a Productos →
                </button>
              )}
            </div>
          </div>

          {activeSection === "overview" && (
            <AdminOverview onNavigate={handleSelectSection} />
          )}
          {activeSection === "products" && (
            <AdminProductsView globalSearch={globalSearch} />
          )}
          {activeSection === "payments" && (
            <AdminPaymentsView globalSearch={globalSearch} />
          )}
          {activeSection === "users" && (
            <AdminUsersView globalSearch={globalSearch} />
          )}
        </main>
      </div>
    </div>
  );
}
