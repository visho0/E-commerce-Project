import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { ChevronRight } from "lucide-react";
import { CatalogExplorer } from "@/components/products/catalog-explorer";
import {
  getBrandsWithCounts,
  getCategoriesWithCounts,
  getProducts,
  getSpecFacets,
} from "@/lib/storefront-queries";
import type { ProductSortOption } from "@/types/storefront";

function CatalogSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-100" />
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="h-96 animate-pulse rounded-2xl bg-slate-100 lg:col-span-3" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 lg:col-span-9">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-72 animate-pulse rounded-2xl bg-slate-100"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function getParam(
  sp: Record<string, string | string[] | undefined>,
  key: string
): string | undefined {
  const val = sp[key];
  return Array.isArray(val) ? val[0] : val;
}

const VALID_SORTS = new Set<ProductSortOption>([
  "featured",
  "price-asc",
  "price-desc",
  "discount",
  "rating",
]);

async function CatalogContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  const sp = await searchParams;

  const category = getParam(sp, "categoria") ?? "all";
  const brand = getParam(sp, "marca") ?? "all";
  const q = getParam(sp, "q") ?? "";
  const spec = getParam(sp, "spec") ?? "";
  const flashOnly = getParam(sp, "flash") === "true";
  const rawSort = getParam(sp, "orden") ?? "featured";
  const sort: ProductSortOption = VALID_SORTS.has(rawSort as ProductSortOption)
    ? (rawSort as ProductSortOption)
    : "featured";

  const [products, categories, brands, specFacets] = await Promise.all([
    getProducts({
      category,
      brand,
      q,
      spec,
      flashOnly,
      sort,
    }),
    getCategoriesWithCounts(),
    getBrandsWithCounts(),
    getSpecFacets(category),
  ]);

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-[#08332e]">
          Inicio
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="font-semibold text-slate-900">Catálogo Completo</span>
      </nav>

      {/* Header */}
      <div className="mt-4 mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#14b8a6]">
          PostgreSQL · Prisma 8
        </span>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Catálogo de Hardware &amp; Periféricos
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Filtra por categoría, marca o especificaciones técnicas en tiempo real.
        </p>
      </div>

      <CatalogExplorer
        products={products}
        categories={categories}
        brands={brands}
        specFacets={specFacets}
        initialCategory={category}
        initialBrand={brand}
        initialQuery={q}
        initialSpec={spec}
        initialSort={sort}
        initialFlashOnly={flashOnly}
      />
    </main>
  );
}

export default function ProductosPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<CatalogSkeleton />}>
      <CatalogContent searchParams={searchParams} />
    </Suspense>
  );
}
