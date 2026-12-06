"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES, type CategorySlug } from "@/data/mock-products";
import { useCart } from "@/context/cart-context";

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { setSelectedCategory } = useCart();

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeIndex];

  const handleCtaClick = (category: CategorySlug) => {
    setSelectedCategory(category);
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pt-5 sm:px-6 sm:pt-6">
      <div className="group relative overflow-hidden rounded-3xl bg-[#08332e] shadow-sm">
        {/* Background Visual Layer */}
        <div className="relative min-h-[360px] sm:min-h-[400px] lg:min-h-[430px] flex items-center">
          {/* Right-aligned studio product image */}
          <div className="absolute inset-0">
            <Image
              key={current.id}
              src={current.image}
              alt={current.title}
              fill
              priority
              className="object-cover object-right transition-opacity duration-500"
            />
            {/* Smooth dark-teal gradient overlay for clean left-side typography contrast */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, #062b27 0%, #08332e 42%, rgba(8,51,46,0.75) 62%, rgba(8,51,46,0.12) 100%)",
              }}
            />
          </div>

          {/* Left Content */}
          <div className="relative z-10 max-w-xl px-7 py-12 sm:px-12 lg:px-14">
            <span className="inline-block rounded-full bg-[#e11d48] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-xs">
              {current.badge}
            </span>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px]">
              {current.title}
            </h1>

            <p className="mt-3 text-[11px] font-medium uppercase tracking-widest text-teal-100/80 sm:text-xs">
              {current.subtitle}
            </p>

            <div className="mt-5 flex items-baseline gap-2.5 text-white">
              <span className="text-sm font-medium text-teal-100/85">
                {current.priceLabel}
              </span>
              <span className="text-2xl font-extrabold tracking-tight text-[#2dd4bf] sm:text-3xl">
                {current.priceHighlight}
              </span>
              <span className="text-sm font-medium text-teal-100/85">
                {current.priceSuffix}
              </span>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => handleCtaClick(current.targetCategory)}
                className="inline-flex h-11 items-center justify-center rounded-full bg-white px-7 text-sm font-bold text-[#08332e] shadow-sm transition-all hover:bg-teal-50 hover:scale-[1.02] active:scale-[0.99] cursor-pointer"
              >
                {current.ctaLabel}
              </button>
            </div>
          </div>

          {/* Subtle Left / Right Controls on Hover */}
          <button
            type="button"
            aria-label="Slide anterior"
            onClick={() =>
              setActiveIndex(
                (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
              )
            }
            className="absolute left-3 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full bg-black/25 p-2 text-white/80 opacity-0 backdrop-blur-xs transition-all hover:bg-black/45 hover:text-white group-hover:opacity-100 sm:flex cursor-pointer"
          >
            <ChevronLeft className="size-5" />
          </button>

          <button
            type="button"
            aria-label="Siguiente slide"
            onClick={() =>
              setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
            }
            className="absolute right-3 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full bg-black/25 p-2 text-white/80 opacity-0 backdrop-blur-xs transition-all hover:bg-black/45 hover:text-white group-hover:opacity-100 sm:flex cursor-pointer"
          >
            <ChevronRight className="size-5" />
          </button>

          {/* Bottom Carousel Dots */}
          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Ir al slide ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "w-7 bg-white"
                    : "w-1.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
