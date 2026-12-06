"use client";

import Link from "next/link";
import { ChevronDown, ShieldCheck, Zap } from "lucide-react";

export function TopAnnouncementBar() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#08332e] text-white text-xs">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Left: Language, Currency & Shipping */}
        <div className="flex items-center gap-4 sm:gap-6">
          <button
            type="button"
            className="hidden sm:inline-flex items-center gap-1 text-white/90 hover:text-white transition-colors cursor-pointer"
          >
            <span>Español</span>
            <ChevronDown className="size-3 opacity-75" />
          </button>
          <button
            type="button"
            className="hidden sm:inline-flex items-center gap-1 text-white/90 hover:text-white transition-colors cursor-pointer"
          >
            <span>USD</span>
            <ChevronDown className="size-3 opacity-75" />
          </button>
          <span className="truncate font-medium text-white/95">
            Envío gratis en pedidos sobre $100
          </span>
        </div>

        {/* Right: Quick Links */}
        <nav className="flex items-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={() => scrollToSection("flash-sale")}
            className="inline-flex items-center gap-1 font-semibold text-[#2dd4bf] hover:text-[#5eead4] transition-colors cursor-pointer"
          >
            <Zap className="size-3.5 fill-current" />
            <span>Ofertas Flash</span>
          </button>
          <a
            href="#footer"
            className="hidden md:inline-block text-white/85 hover:text-white transition-colors"
          >
            Seguir Pedido
          </a>
          <a
            href="#beneficios"
            className="hidden md:inline-block text-white/85 hover:text-white transition-colors"
          >
            Nosotros
          </a>
          <a
            href="#footer"
            className="hidden sm:inline-block text-white/85 hover:text-white transition-colors"
          >
            Contacto
          </a>
          <a
            href="#catalog"
            className="hidden lg:inline-block text-white/85 hover:text-white transition-colors"
          >
            Guías PC
          </a>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 font-semibold text-teal-100 hover:bg-white/20 hover:text-white transition-colors"
          >
            <ShieldCheck className="size-3 text-[#2dd4bf]" />
            <span>Panel Admin</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
