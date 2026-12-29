"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? "No se pudo registrar tu correo.");
        return;
      }

      setStatus("success");
      setFeedback(data.message ?? "Suscripción confirmada.");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Error de red al suscribirte.");
    }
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
                <Link href="/categorias/pc-gamer" className="hover:text-white transition-colors">
                  PCs Gamer Armadas
                </Link>
              </li>
              <li>
                <Link href="/categorias/monitores" className="hover:text-white transition-colors">
                  Monitores OLED & IPS
                </Link>
              </li>
              <li>
                <Link href="/categorias/teclados" className="hover:text-white transition-colors">
                  Teclados Mecánicos
                </Link>
              </li>
              <li>
                <Link href="/productos" className="hover:text-white transition-colors">
                  Catálogo Completo
                </Link>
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
                <Link href="/#beneficios" className="hover:text-white transition-colors">
                  Garantía de Componentes
                </Link>
              </li>
              <li>
                <Link href="/productos" className="hover:text-white transition-colors">
                  Buscador por Especificaciones
                </Link>
              </li>
              <li>
                <Link href="/#beneficios" className="hover:text-white transition-colors">
                  Compatibilidad & Armado
                </Link>
              </li>
              <li>
                <Link href="/productos?flash=true" className="hover:text-white transition-colors">
                  Ofertas Flash
                </Link>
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
                disabled={status === "loading"}
                className="h-9 flex-1 rounded-full bg-white/10 px-4 text-xs text-white placeholder:text-teal-100/50 outline-none ring-1 ring-white/15 focus:ring-[#2dd4bf] disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                aria-label="Suscribirse"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#14b8a6] text-white hover:bg-[#0d9488] transition-colors cursor-pointer disabled:opacity-60"
              >
                {status === "loading" ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <ArrowRight className="size-4" />
                )}
              </button>
            </form>
            {feedback && (
              <p
                className={`mt-2 text-[11px] font-medium ${
                  status === "error" ? "text-rose-300" : "text-[#2dd4bf]"
                }`}
              >
                {feedback}
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-teal-100/60 sm:flex-row">
          <p>© 2026 TechVive Hardware · Next.js App Router + Prisma 8 + PostgreSQL.</p>
          <p>Fase 2 — Catálogo conectado a PostgreSQL</p>
        </div>
      </div>
    </footer>
  );
}
