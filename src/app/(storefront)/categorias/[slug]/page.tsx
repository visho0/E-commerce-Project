import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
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

function CategorySkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <div className="h-8 w-56 animate-pulse rounded-lg bg-slate-100" />
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="h-80 animate-pulse rounded-2xl bg-slate-100 lg:col-span-3" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 lg:col-span-9">
          {Array.from({ length: 3 }).map((_, idx) => (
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

async function CategoryContent({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  const [{ slug }, sp] = await Promise.all([params, searchParams]);

  const categories = await getCategoriesWithCounts();
  const category = categories.find((c) => c.slug === slug);
  if (!category) {
    notFound();
  }

  const brand = getParam(sp, "marca") ?? "all";
  const q = getParam(sp, "q") ?? "";
  const spec = getParam(sp, "spec") ?? "";
  const flashOnly = getParam(sp, "flash") === "true";
  const rawSort = getParam(sp, "orden") ?? "featured";
  const sort: ProductSortOption = VALID_SORTS.has(rawSort as ProductSortOption)
    ? (rawSort as ProductSortOption)
    : "featured";

  const [products, brands, specFacets] = await Promise.all([
    getProducts({
      category: slug,
      brand,
      q,
      spec,
      flashOnly,
      sort,
    }),
    getBrandsWithCounts(),
    getSpecFacets(slug),
  ]);

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      <nav className="flex items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-[#08332e]">
          Inicio
        </Link>
        <ChevronRight className="size-3.5" />
        <Link href="/productos" className="hover:text-[#08332e]">
          Catálogo
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="font-semibold text-slate-900">{category.label}</span>
      </nav>

      <div className="mt-4 mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#14b8a6]">
          Categoría Hardware
        </span>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {category.label}
        </h1>
        {category.description && (
          <p className="mt-1.5 text-sm text-slate-600">{category.description}</p>
        )}
      </div>

      <CatalogExplorer
        products={products}
        categories={categories}
        brands={brands}
        specFacets={specFacets}
        initialCategory={slug}
        lockedCategory={slug}
        initialBrand={brand}
        initialQuery={q}
        initialSpec={spec}
        initialSort={sort}
        initialFlashOnly={flashOnly}
      />
    </main>
  );
}

export default function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<CategorySkeleton />}>
      <CategoryContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
