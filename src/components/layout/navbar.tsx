"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart } from "@/context/cart-context";
import type { CategorySlug } from "@/types/storefront";

interface NavDropdownGroup {
  label: string;
  category: CategorySlug;
  items: { label: string; category: CategorySlug }[];
}

const NAV_GROUPS: NavDropdownGroup[] = [
  {
    label: "PC Gamer",
    category: "pc-gamer",
    items: [
      { label: "PCs Armadas Pro", category: "pc-gamer" },
      { label: "Workstations", category: "pc-gamer" },
      { label: "Setups Completos", category: "pc-gamer" },
    ],
  },
  {
    label: "Monitores",
    category: "monitores",
    items: [
      { label: "Monitores OLED 240Hz", category: "monitores" },
      { label: "Esports 180Hz IPS", category: "monitores" },
      { label: "Monitores Curvos QHD", category: "monitores" },
    ],
  },
  {
    label: "Periféricos",
    category: "teclados",
    items: [
      { label: "Teclados Mecánicos", category: "teclados" },
      { label: "Mouse Ultra-Ligeros", category: "mouse" },
      { label: "Audífonos Wireless", category: "audifonos" },
    ],
  },
  {
    label: "Componentes",
    category: "componentes",
    items: [
      { label: "Tarjetas Gráficas", category: "componentes" },
      { label: "Ver Todo el Hardware", category: "all" },
    ],
  },
];

export function Navbar() {
  const {
    totalItems,
    openCart,
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
  } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  const handleSelectCategory = (category: CategorySlug) => {
    setSelectedCategory(category);
    setMobileMenuOpen(false);

    if (isHome) {
      const catalog = document.getElementById("catalog");
      if (catalog) {
        catalog.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    if (category === "all") {
      router.push("/productos");
    } else {
      router.push(`/categorias/${category}`);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (isHome && value.trim().length > 0) {
      const catalog = document.getElementById("catalog");
      if (catalog) {
        const rect = catalog.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.85) {
          catalog.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      router.push("/productos");
      return;
    }
    router.push(`/productos?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex lg:hidden items-center justify-center rounded-full p-2 text-slate-700 hover:bg-slate-100"
            aria-label="Abrir menú"
          >
            <Menu className="size-5" />
          </button>

          <Link
            href="/"
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-[#08332e] text-[#2dd4bf] shadow-xs transition-transform group-hover:scale-105">
              <svg
                viewBox="0 0 24 24"
                className="size-5 fill-current"
                aria-hidden="true"
              >
                <path d="M5 4h14l-2.2 4.2H13.5V20l-4.2-1.8V8.2H5V4z" />
              </svg>
            </span>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              TechVive
            </span>
          </Link>
        </div>

        {/* Center: Desktop Category Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {NAV_GROUPS.map((group) => (
            <DropdownMenu key={group.label}>
              <DropdownMenuTrigger
                render={
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-[#f5f6f7] hover:text-[#08332e] transition-colors outline-none cursor-pointer"
                  />
                }
              >
                <span>{group.label}</span>
                <ChevronDown className="size-3.5 text-slate-400" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                {group.items.map((item) => (
                  <DropdownMenuItem
                    key={item.label}
                    onClick={() => handleSelectCategory(item.category)}
                    className="cursor-pointer"
                  >
                    {item.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
          <Link
            href="/productos"
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
              pathname === "/productos"
                ? "bg-[#e6f7f5] font-semibold text-[#08332e]"
                : "text-slate-700 hover:bg-[#f5f6f7] hover:text-[#08332e]"
            }`}
          >
            Catálogo
          </Link>
        </nav>

        {/* Right: Pill Search + Account + Cart */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <form
            onSubmit={handleSearchSubmit}
            className="relative hidden md:flex items-center"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Buscar productos o specs..."
              aria-label="Buscar productos"
              className="h-10 w-52 lg:w-64 rounded-full bg-[#f4f5f6] pl-4 pr-10 text-sm text-slate-900 placeholder:text-slate-400 outline-none ring-1 ring-transparent focus:bg-white focus:ring-[#14b8a6] transition-all"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Limpiar búsqueda"
                className="absolute right-3 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="size-4" />
              </button>
            ) : (
              <button
                type="submit"
                aria-label="Buscar"
                className="absolute right-3.5 text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                <Search className="size-4" />
              </button>
            )}
          </form>

          <button
            type="button"
            aria-label="Mi Cuenta"
            title="Cuenta (próximamente en Fase 3)"
            className="flex size-10 items-center justify-center rounded-full bg-[#f4f5f6] text-slate-700 hover:bg-[#e8eaec] transition-colors cursor-pointer"
          >
            <User className="size-[18px]" />
          </button>

          <Button
            type="button"
            variant="ghost"
            onClick={openCart}
            className="relative h-10 rounded-full px-3.5 text-sm font-semibold text-slate-800 hover:bg-[#f4f5f6] gap-2 cursor-pointer"
          >
            <ShoppingCart className="size-[18px]" />
            <span className="hidden sm:inline">Carrito</span>
            {totalItems > 0 && (
              <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#14b8a6] text-[11px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="border-t border-gray-100 px-4 py-2.5 md:hidden">
        <form onSubmit={handleSearchSubmit} className="relative flex items-center">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Buscar PCs, monitores, mouse, teclados..."
            className="h-9 w-full rounded-full bg-[#f4f5f6] pl-4 pr-9 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:bg-white focus:ring-1 focus:ring-[#14b8a6]"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 text-slate-400"
            >
              <X className="size-4" />
            </button>
          ) : (
            <button
              type="submit"
              aria-label="Buscar"
              className="absolute right-3 text-slate-500"
            >
              <Search className="size-4" />
            </button>
          )}
        </form>
      </div>

      {/* Mobile Drawer Navigation */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetHeader className="border-b px-5 py-4 text-left">
            <SheetTitle className="flex items-center gap-2 text-lg font-extrabold text-[#08332e]">
              TechVive Categorías
            </SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-1 p-4">
            {[
              { label: "Todo el Catálogo", slug: "all" as CategorySlug },
              { label: "PC Gamer", slug: "pc-gamer" as CategorySlug },
              { label: "Monitores", slug: "monitores" as CategorySlug },
              { label: "Mouse", slug: "mouse" as CategorySlug },
              { label: "Teclados", slug: "teclados" as CategorySlug },
              { label: "Laptops", slug: "laptops" as CategorySlug },
              { label: "Audífonos", slug: "audifonos" as CategorySlug },
              { label: "Componentes", slug: "componentes" as CategorySlug },
            ].map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleSelectCategory(cat.slug)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-[#f5f6f7] hover:text-[#08332e]"
              >
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
