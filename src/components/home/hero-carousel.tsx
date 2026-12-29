"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { CategorySlug, HeroSlide } from "@/types/storefront";
import { useCart } from "@/context/cart-context";

interface HeroCarouselProps {
  slides: HeroSlide[];
}

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { setSelectedCategory } = useCart();

  const totalSlides = slides.length;

  const goNext = useCallback(() => {
    if (totalSlides === 0) return;
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    if (totalSlides === 0) return;
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    const timer = setInterval(goNext, 5500);
    return () => clearInterval(timer);
  }, [goNext, isPaused, totalSlides]);

  if (totalSlides === 0) return null;

  const handleCtaClick = (category: CategorySlug) => {
    setSelectedCategory(category);
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 sm:pt-5">
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="group relative overflow-hidden rounded-2xl bg-[#08332e] shadow-sm ring-1 ring-[#08332e]/10"
      >
        {/* Sliding Carousel Track */}
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              className="relative h-[225px] w-full shrink-0 sm:h-[250px] lg:h-[268px] flex items-center"
            >
              {/* Background Image + Gradient */}
              <div className="absolute inset-0">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority={idx === 0}
                  className="object-cover object-right"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(95deg, #05221f 0%, #08332e 45%, rgba(8,51,46,0.82) 66%, rgba(8,51,46,0.22) 100%)",
                  }}
                />
              </div>

              {/* Compact Left Content */}
              <div className="relative z-10 max-w-xl px-6 py-5 sm:px-10 lg:px-12">
                <div className="flex items-center gap-2.5">
                  <span className="inline-block rounded-full bg-[#e11d48] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
                    {slide.badge}
                  </span>
                  <span className="hidden sm:inline-block text-[11px] font-medium text-teal-200/80">
                    {slide.priceSuffix}
                  </span>
                </div>

                <h1 className="mt-2.5 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-[34px]">
                  {slide.title}
                </h1>

                <p className="mt-1.5 line-clamp-1 text-xs font-medium text-teal-100/80 sm:text-sm">
                  {slide.subtitle}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => handleCtaClick(slide.targetCategory)}
                    className="inline-flex h-9 items-center gap-2 rounded-full bg-white px-5 text-xs font-bold text-[#08332e] shadow-sm transition-all hover:bg-teal-50 hover:scale-[1.02] active:scale-[0.99] sm:h-10 sm:text-sm cursor-pointer"
                  >
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight className="size-3.5" />
                  </button>

                  <div className="flex items-baseline gap-1.5 text-white">
                    <span className="text-xs font-medium text-teal-100/75">
                      {slide.priceLabel}
                    </span>
                    <span className="text-xl font-extrabold tracking-tight text-[#2dd4bf] sm:text-2xl">
                      {slide.priceHighlight}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Top-Right Compact Slide Counter */}
        <div className="pointer-events-none absolute right-4 top-3.5 z-20 hidden rounded-full bg-black/30 px-2.5 py-1 font-mono text-[11px] font-semibold text-white/90 backdrop-blur-xs sm:block">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(totalSlides).padStart(2, "0")}
        </div>

        {/* Carousel Prev / Next Arrows */}
        <button
          type="button"
          aria-label="Slide anterior"
          onClick={goPrev}
          className="absolute left-2.5 top-1/2 z-20 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white/85 backdrop-blur-xs transition-all hover:bg-black/55 hover:text-white sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
        >
          <ChevronLeft className="size-4" />
        </button>

        <button
          type="button"
          aria-label="Siguiente slide"
          onClick={goNext}
          className="absolute right-2.5 top-1/2 z-20 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white/85 backdrop-blur-xs transition-all hover:bg-black/55 hover:text-white sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
        >
          <ChevronRight className="size-4" />
        </button>

        {/* Bottom Carousel Indicators */}
        <div className="absolute bottom-3 right-4 z-20 flex items-center gap-1.5 sm:left-1/2 sm:right-auto sm:-translate-x-1/2">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Ir al slide ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex
                  ? "w-6 bg-[#2dd4bf]"
                  : "w-1.5 bg-white/40 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
