"use client";

import {
  Cpu,
  Headphones,
  Keyboard,
  Laptop,
  Monitor,
  Mouse,
  PcCase,
} from "lucide-react";
import type { CategorySlug, CategoryStripItem } from "@/types/storefront";
import { useCart } from "@/context/cart-context";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "pc-gamer": PcCase,
  monitores: Monitor,
  mouse: Mouse,
  teclados: Keyboard,
  laptops: Laptop,
  audifonos: Headphones,
  componentes: Cpu,
};

interface CategoryStripProps {
  categories: CategoryStripItem[];
}

export function CategoryStrip({ categories }: CategoryStripProps) {
  const { selectedCategory, setSelectedCategory } = useCart();

  const handleSelect = (slug: CategorySlug) => {
    setSelectedCategory(slug);
    const catalog = document.getElementById("catalog");
    if (catalog) {
      catalog.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Show the 6 primary strip categories to preserve the 6-column horizontal strip layout
  const stripItems = categories.slice(0, 6);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 sm:pt-7">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {stripItems.map((item) => {
          const Icon = CATEGORY_ICONS[item.slug] ?? Monitor;
          const isActive = selectedCategory === item.slug;

          return (
            <button
              key={item.slug}
              type="button"
              onClick={() => handleSelect(item.slug)}
              className={`group flex h-16 items-center justify-center gap-3 rounded-xl px-4 transition-all cursor-pointer ${
                isActive
                  ? "bg-[#08332e] text-white shadow-sm ring-1 ring-[#08332e]"
                  : "bg-[#f4f5f6] text-slate-800 hover:bg-[#eaeced] hover:text-[#08332e]"
              }`}
            >
              <span
                className={`flex size-8 items-center justify-center rounded-lg transition-colors ${
                  isActive
                    ? "bg-white/15 text-[#2dd4bf]"
                    : "bg-white text-slate-700 shadow-2xs group-hover:text-[#08332e]"
                }`}
              >
                <Icon className="size-[18px]" />
              </span>
              <span className="text-sm font-semibold tracking-tight">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
