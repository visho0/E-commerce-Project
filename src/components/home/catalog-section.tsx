"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, SlidersHorizontal, X } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type {
  CategorySlug,
  CategoryStripItem,
  Product,
  ProductSortOption,
} from "@/types/storefront";
import { useCart } from "@/context/cart-context";
import { ProductCard } from "@/components/products/product-card";

interface CatalogSectionProps {
  products: Product[];
  categories: CategoryStripItem[];
  onQuickView: (product: Product) => void;
}

export function CatalogSection({
  products,
  categories,
  onQuickView,
}: CatalogSectionProps) {
  const {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
  } = useCart();
  const [sortBy, setSortBy] = useState<ProductSortOption>("featured");

  const categoryTabs = useMemo(
    () => [
      { slug: "all" as CategorySlug, label: "Todos" },
      ...categories.map((c) => ({ slug: c.slug as CategorySlug, label: c.label })),
    ],
    [categories]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = products.filter((product) => {
      const catMatch =
        selectedCategory === "all" || product.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;

      return (
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        product.shortDesc.toLowerCase().includes(q) ||
        product.specs.some(
          (s) =>
            s.label.toLowerCase().includes(q) ||
            s.value.toLowerCase().includes(q)
        )
      );
    });

    const sorted = [...matches];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "discount") {
      sorted.sort(
        (a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0)
      );
    }
    return sorted;
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <section
      id="catalog"
      className="mx-auto w-full max-w-7xl px-4 pt-14 sm:px-6 sm:pt-16"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#14b8a6]">
            Hardware & Periféricos
          </span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px]">
            Explora el Catálogo
          </h2>
        </div>

        {/* Sort Control + Full Catalog Link */}
        <div className="flex flex-wrap items-center gap-3">
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f7f5] px-3 py-1.5 text-xs font-semibold text-[#08332e] hover:bg-[#d1f2ee] cursor-pointer"
            >
              <span>Búsqueda: &ldquo;{searchQuery}&rdquo;</span>
              <X className="size-3.5" />
            </button>
          )}

          <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700">
            <SlidersHorizontal className="size-3.5 text-slate-400" />
            <select
              aria-label="Ordenar productos"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as ProductSortOption)}
              className="bg-transparent font-semibold text-slate-900 outline-none cursor-pointer"
            >
              <option value="featured">Destacados</option>
              <option value="price-asc">Menor precio</option>
              <option value="price-desc">Mayor precio</option>
              <option value="discount">Mayor descuento</option>
            </select>
          </div>

          <Link
            href="/productos"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#08332e] hover:text-[#14b8a6] transition-colors"
          >
            <span>Filtros avanzados</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>

      {/* Category Filter Tabs (shadcn Tabs) */}
      <div className="mt-6 overflow-x-auto pb-1">
        <Tabs
          value={selectedCategory}
          onValueChange={(val) => setSelectedCategory(val as CategorySlug)}
        >
          <TabsList className="h-auto gap-1.5 rounded-full bg-[#f4f5f6] p-1">
            {categoryTabs.map((tab) => (
              <TabsTrigger
                key={tab.slug}
                value={tab.slug}
                className="rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold text-slate-600 data-active:bg-[#08332e] data-active:text-white data-active:shadow-xs cursor-pointer"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-[#f8f9fa] px-6 py-14 text-center">
          <p className="text-base font-semibold text-slate-900">
            No encontramos productos con esos filtros
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Intenta limpiar la búsqueda o seleccionar otra categoría de hardware.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="mt-4 rounded-full bg-[#08332e] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0c463e] cursor-pointer"
          >
            Ver todo el catálogo
          </button>
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      )}
    </section>
  );
}
