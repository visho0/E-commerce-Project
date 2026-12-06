"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer id="footer" className="mt-auto bg-[#08332e] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-white text-[#08332e]">
                <svg
                  viewBox="0 0 24 24"
                  className="size-5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M5 4h14l-2.2 4.2H13.5V20l-4.2-1.8V8.2H5V4z" />
                </svg>
              </span>
              <span className="text-xl font-extrabold tracking-tight">
                TechVive
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-teal-100/75">
              Tu tienda especializada en computación, PCs Gamer armadas, monitores de alta tasa de refresco y periféricos competitivos.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#2dd4bf]">
              Categorías
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-teal-100/80">
              <li>
                <a href="#catalog" className="hover:text-white transition-colors">
                  PCs Gamer Armadas
                </a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-white transition-colors">
                  Monitores OLED & IPS
                </a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-white transition-colors">
                  Teclados Mecánicos
                </a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-white transition-colors">
                  Mouse & Audífonos
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#2dd4bf]">
              Soporte & Ayuda
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-teal-100/80">
              <li>
                <a href="#beneficios" className="hover:text-white transition-colors">
                  Garantía de Componentes
                </a>
              </li>
              <li>
                <a href="#beneficios" className="hover:text-white transition-colors">
                  Seguimiento de Pedidos
                </a>
              </li>
              <li>
                <a href="#beneficios" className="hover:text-white transition-colors">
                  Compatibilidad & Armado
                </a>
              </li>
              <li>
                <a href="#flash-sale" className="hover:text-white transition-colors">
                  Ofertas Flash
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#2dd4bf]">
              Alertas de Stock & Ofertas
            </h4>
            <p className="mt-3 text-xs text-teal-100/75">
              Recibe avisos de reposición de GPUs y descuentos exclusivos.
            </p>
            <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                className="h-9 flex-1 rounded-full bg-white/10 px-4 text-xs text-white placeholder:text-teal-100/50 outline-none ring-1 ring-white/15 focus:ring-[#2dd4bf]"
              />
              <button
                type="submit"
                aria-label="Suscribirse"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#14b8a6] text-white hover:bg-[#0d9488] transition-colors cursor-pointer"
              >
                <ArrowRight className="size-4" />
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-[11px] font-medium text-[#2dd4bf]">
                Suscripción registrada en modo demo UI.
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-teal-100/60 sm:flex-row">
          <p>© 2026 TechVive Hardware. Fase 1 — Desarrollo UI (Next.js + shadcn/ui).</p>
          <p>Próxima fase: PostgreSQL + Prisma ORM</p>
        </div>
      </div>
    </footer>
  );
}
