"use client";

import Image from "next/image";
import {
  ArrowRight,
  Headset,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { useCart } from "@/context/cart-context";
import type { CategorySlug } from "@/data/mock-products";

export function PromoBanners() {
  const { setSelectedCategory } = useCart();

  const jumpTo = (cat: CategorySlug) => {
    setSelectedCategory(cat);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Dual Split Hardware Banners */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-16 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Left Card: Custom PC Builds */}
          <div className="relative flex min-h-[250px] items-center overflow-hidden rounded-3xl bg-[#08332e] p-7 sm:p-9">
            <div className="relative z-10 max-w-xs">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#2dd4bf]">
                Ensamblaje Profesional
              </span>
              <h3 className="mt-3 text-2xl font-extrabold leading-tight text-white">
                PCs Gamer Listas para Competir
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-teal-100/80">
                Cableado limpio, pruebas térmicas de 24h y garantía oficial en cada componente.
              </p>
              <button
                type="button"
                onClick={() => jumpTo("pc-gamer")}
                className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-bold text-[#08332e] hover:bg-teal-50 transition-colors cursor-pointer"
              >
                <span>Ver PCs Armadas</span>
                <ArrowRight className="size-3.5" />
              </button>
            </div>
            <div className="pointer-events-none absolute -right-4 bottom-0 top-0 w-1/2 opacity-90">
              <Image
                src="/images/hero-gpu-pc.jpg"
                alt="PC Gamer Armada"
                fill
                className="object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, #08332e 5%, rgba(8,51,46,0.35) 55%, transparent 100%)",
                }}
              />
            </div>
          </div>

          {/* Right Card: Peripherals & Keyboards */}
          <div className="relative flex min-h-[250px] items-center overflow-hidden rounded-3xl bg-[#f5f6f7] p-7 sm:p-9">
            <div className="relative z-10 max-w-xs">
              <span className="inline-block rounded-full bg-[#e6f7f5] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#08332e]">
                Setup Minimalista
              </span>
              <h3 className="mt-3 text-2xl font-extrabold leading-tight text-slate-900">
                Teclados Custom & Mouse 54g
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Switches mecánicos y magnéticos de baja latencia diseñados para esports.
              </p>
              <button
                type="button"
                onClick={() => jumpTo("teclados")}
                className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#08332e] px-5 py-2 text-xs font-bold text-white hover:bg-[#0c463e] transition-colors cursor-pointer"
              >
                <span>Explorar Periféricos</span>
                <ArrowRight className="size-3.5" />
              </button>
            </div>
            <div className="pointer-events-none absolute right-2 top-1/2 hidden size-52 -translate-y-1/2 overflow-hidden rounded-2xl sm:block">
              <Image
                src="/images/prod-keyboard.jpg"
                alt="Teclado Mecánico 75%"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Guarantee Strip */}
      <section
        id="beneficios"
        className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Truck,
              title: "Envío Express Asegurado",
              desc: "Despacho en 24-48h y envío gratis sobre $100.",
            },
            {
              icon: ShieldCheck,
              title: "Garantía Oficial Hardware",
              desc: "Hasta 36 meses de respaldo directo en componentes.",
            },
            {
              icon: Wrench,
              title: "Testeo de Rendimiento",
              desc: "Cada PC armada pasa benchmarks de estrés antes de salir.",
            },
            {
              icon: Headset,
              title: "Asesoría Especializada",
              desc: "Te ayudamos a verificar compatibilidad de CPU, GPU y RAM.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-2xl border border-gray-100 bg-white p-5 shadow-2xs"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f7f5] text-[#08332e]">
                  <Icon className="size-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
