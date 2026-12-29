"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Flame,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { ProductQuickView } from "@/components/products/product-quick-view";
import type {
  BrandOption,
  CategoryStripItem,
  Product,
  ProductSortOption,
} from "@/types/storefront";

interface CatalogExplorerProps {
  products: Product[];
  categories: CategoryStripItem[];
  brands: BrandOption[];
  specFacets: { label: string; values: string[] }[];
  initialCategory?: string;
  initialBrand?: string;
  initialQuery?: string;
  initialSpec?: string;
  initialSort?: ProductSortOption;
  initialFlashOnly?: boolean;
  lockedCategory?: string;
}

export function CatalogExplorer({
  products,
  categories,
  brands,
  specFacets,
  initialCategory = "all",
  initialBrand = "all",
  initialQuery = "",
  initialSpec = "",
  initialSort = "featured",
  initialFlashOnly = false,
  lockedCategory,
}: CatalogExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [searchInput, setSearchInput] = useState(initialQuery);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );

  const activeCategory = lockedCategory ?? initialCategory;

  const navigateWithParams = (overrides: {
    category?: string;
    brand?: string;
    q?: string;
    spec?: string;
    sort?: ProductSortOption;
    flash?: boolean;
  }) => {
    const nextCat = overrides.category ?? activeCategory;
    const nextBrand = overrides.brand ?? initialBrand;
    const nextQ = overrides.q ?? searchInput;
    const nextSpec = overrides.spec ?? initialSpec;
    const nextSort = overrides.sort ?? initialSort;
    const nextFlash = overrides.flash ?? initialFlashOnly;

    const params = new URLSearchParams();
    if (!lockedCategory && nextCat && nextCat !== "all") {
      params.set("categoria", nextCat);
    }
    if (nextBrand && nextBrand !== "all") {
      params.set("marca", nextBrand);
    }
    if (nextQ.trim()) {
      params.set("q", nextQ.trim());
    }
    if (nextSpec.trim()) {
      params.set("spec", nextSpec.trim());
    }
    if (nextSort && nextSort !== "featured") {
      params.set("orden", nextSort);
    }
    if (nextFlash) {
      params.set("flash", "true");
    }

    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateWithParams({ q: searchInput });
  };

  const hasActiveFilters =
    (!lockedCategory && activeCategory !== "all") ||
    initialBrand !== "all" ||
    Boolean(initialQuery) ||
    Boolean(initialSpec) ||
    initialFlashOnly;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Sidebar Filters */}
      <aside className="space-y-6 lg:col-span-3">
        <div className="rounded-2xl border border-slate-200/80 bg-[#f8f9fa] p-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <SlidersHorizontal className="size-4 text-[#14b8a6]" />
              <span>Filtros</span>
            </h2>
            {hasActiveFilters && (
              <Link
                href={pathname}
                onClick={() => setSearchInput("")}
                className="text-xs font-semibold text-[#08332e] hover:text-[#14b8a6]"
              >
                Limpiar todo
              </Link>
            )}
          </div>

          {/* Search inside catalog */}
          <form onSubmit={handleSearchSubmit} className="mt-4">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Buscar por nombre o spec
            </label>
            <div className="relative mt-1.5 flex items-center">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Ej: 240Hz, DDR5, OLED..."
                className="h-9 w-full rounded-full border border-slate-200 bg-white pl-3.5 pr-9 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#14b8a6]"
              />
              {searchInput ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    navigateWithParams({ q: "" });
                  }}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              ) : (
                <button
                  type="submit"
                  aria-label="Aplicar búsqueda"
                  className="absolute right-3 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <Search className="size-3.5" />
                </button>
              )}
            </div>
          </form>

          {/* Flash Sale Toggle */}
          <div className="mt-5 border-t border-slate-200/80 pt-4">
            <button
              type="button"
              onClick={() => navigateWithParams({ flash: !initialFlashOnly })}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                initialFlashOnly
                  ? "bg-[#08332e] text-white"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              <span className="flex items-center gap-2">
                <Flame
                  className={`size-3.5 ${
                    initialFlashOnly
                      ? "fill-orange-400 text-orange-400"
                      : "text-orange-500"
                  }`}
                />
                <span>Solo Ofertas Flash</span>
              </span>
              <span className="text-[10px] uppercase tracking-wider opacity-80">
                {initialFlashOnly ? "Activo" : "Ver"}
              </span>
            </button>
          </div>

          {/* Category Filter (when not locked to a category route) */}
          {!lockedCategory && (
            <div className="mt-5 border-t border-slate-200/80 pt-4">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Categoría
              </h3>
              <div className="mt-2.5 space-y-1">
                <button
                  type="button"
                  onClick={() => navigateWithParams({ category: "all" })}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    activeCategory === "all"
                      ? "bg-[#08332e] font-semibold text-white"
                      : "text-slate-700 hover:bg-white"
                  }`}
                >
                  <span>Todas las categorías</span>
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => navigateWithParams({ category: cat.slug })}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      activeCategory === cat.slug
                        ? "bg-[#08332e] font-semibold text-white"
                        : "text-slate-700 hover:bg-white"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`font-mono text-[11px] ${
                        activeCategory === cat.slug
                          ? "text-[#2dd4bf]"
                          : "text-slate-400"
                      }`}
                    >
                      {cat.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Brand Filter */}
          <div className="mt-5 border-t border-slate-200/80 pt-4">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Marca
            </h3>
            <div className="mt-2.5 space-y-1">
              <button
                type="button"
                onClick={() => navigateWithParams({ brand: "all" })}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  initialBrand === "all"
                    ? "bg-[#e6f7f5] font-semibold text-[#08332e]"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                <span>Todas las marcas</span>
              </button>
              {brands.map((brand) => (
                <button
                  key={brand.slug}
                  type="button"
                  onClick={() => navigateWithParams({ brand: brand.slug })}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    initialBrand === brand.slug
                      ? "bg-[#e6f7f5] font-semibold text-[#08332e]"
                      : "text-slate-700 hover:bg-white"
                  }`}
                >
                  <span>{brand.name}</span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {brand.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Spec Facets */}
          {specFacets.length > 0 && (
            <div className="mt-5 border-t border-slate-200/80 pt-4">
              <h3 className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <Sparkles className="size-3 text-[#14b8a6]" />
                <span>Especificaciones</span>
              </h3>
              <div className="mt-3 space-y-3">
                {specFacets.slice(0, 4).map((facet) => (
                  <div key={facet.label}>
                    <p className="text-[11px] font-semibold text-slate-700">
                      {facet.label}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {facet.values.slice(0, 3).map((val) => {
                        const isSelected = initialSpec === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() =>
                              navigateWithParams({
                                spec: isSelected ? "" : val,
                              })
                            }
                            className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-[#08332e] text-white"
                                : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-[#08332e]"
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Right Main Grid */}
      <div className="lg:col-span-9">
        {/* Top Bar: Result count + Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span>
              Mostrando{" "}
              <strong className="font-bold text-slate-900">
                {products.length}
              </strong>{" "}
              {products.length === 1 ? "producto" : "productos"}
            </span>
            {initialSpec && (
              <button
                type="button"
                onClick={() => navigateWithParams({ spec: "" })}
                className="inline-flex items-center gap-1 rounded-full bg-[#e6f7f5] px-2.5 py-0.5 text-[11px] font-semibold text-[#08332e] cursor-pointer"
              >
                <span>Spec: {initialSpec}</span>
                <X className="size-3" />
              </button>
            )}
            {initialQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  navigateWithParams({ q: "" });
                }}
                className="inline-flex items-center gap-1 rounded-full bg-[#e6f7f5] px-2.5 py-0.5 text-[11px] font-semibold text-[#08332e] cursor-pointer"
              >
                <span>&ldquo;{initialQuery}&rdquo;</span>
                <X className="size-3" />
              </button>
            )}
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs">
            <span className="text-slate-500">Ordenar:</span>
            <select
              aria-label="Ordenar catálogo"
              value={initialSort}
              onChange={(e) =>
                navigateWithParams({
                  sort: e.target.value as ProductSortOption,
                })
              }
              className="bg-transparent font-semibold text-slate-900 outline-none cursor-pointer"
            >
              <option value="featured">Destacados</option>
              <option value="price-asc">Menor precio</option>
              <option value="price-desc">Mayor precio</option>
              <option value="discount">Mayor descuento</option>
              <option value="rating">Mejor calificados</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {products.length === 0 ? (
          <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-[#f8f9fa] px-6 py-16 text-center">
            <p className="text-base font-bold text-slate-900">
              No hay productos que coincidan con los filtros
            </p>
            <p className="mt-1 max-w-md text-xs text-slate-500">
              Prueba limpiando alguno de los filtros de marca, categoría o especificaciones técnicas.
            </p>
            <Link
              href={pathname}
              onClick={() => setSearchInput("")}
              className="mt-4 rounded-full bg-[#08332e] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0c463e]"
            >
              Restablecer filtros
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        )}
      </div>

      <ProductQuickView
        product={quickViewProduct}
        open={Boolean(quickViewProduct)}
        onOpenChange={(open) => {
          if (!open) setQuickViewProduct(null);
        }}
      />
    </div>
  );
}
