"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Flame } from "lucide-react";
import { PRODUCTS, type Product } from "@/data/mock-products";
import { ProductCard } from "@/components/products/product-card";

interface FlashSaleSectionProps {
  onQuickView: (product: Product) => void;
}

const INITIAL_SECONDS = 1 * 3600 + 24 * 60 + 48; // 01h : 24m : 48s matching reference

export function FlashSaleSection({ onQuickView }: FlashSaleSectionProps) {
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : INITIAL_SECONDS));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  const flashProducts = PRODUCTS.filter((p) => p.isFlashSale);

  return (
    <section
      id="flash-sale"
      className="mx-auto w-full max-w-7xl px-4 pt-12 sm:px-6 sm:pt-14"
    >
      {/* Header Row matching reference: Flash Sale 🔥 + End in [01 h] : [24 m] : [48 s] */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <h2 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px]">
            <span>Flash Sale</span>
            <Flame className="size-6 fill-orange-500 text-orange-500" />
          </h2>

          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="font-medium text-slate-500">Termina en</span>
            <div className="flex items-center gap-1.5 font-mono font-bold text-[#08332e]">
              <span className="rounded-md bg-[#e6f7f5] px-2.5 py-1 text-xs">
                {hours} h
              </span>
              <span className="text-slate-400">:</span>
              <span className="rounded-md bg-[#e6f7f5] px-2.5 py-1 text-xs">
                {minutes} m
              </span>
              <span className="text-slate-400">:</span>
              <span className="rounded-md bg-[#e6f7f5] px-2.5 py-1 text-xs">
                {seconds} s
              </span>
            </div>
          </div>
        </div>

        <a
          href="#catalog"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#08332e] hover:text-[#14b8a6] transition-colors"
        >
          <span>Ver todo</span>
          <ArrowRight className="size-4" />
        </a>
      </div>

      {/* Flash Sale Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {flashProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={onQuickView}
          />
        ))}
      </div>
    </section>
  );
}
