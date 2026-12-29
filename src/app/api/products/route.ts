import { type NextRequest, NextResponse } from "next/server";
import { connection } from "next/server";
import { getProducts } from "@/lib/storefront-queries";
import type { ProductSortOption } from "@/types/storefront";

const VALID_SORTS = new Set<ProductSortOption>([
  "featured",
  "price-asc",
  "price-desc",
  "discount",
  "rating",
]);

export async function GET(request: NextRequest) {
  await connection();
  const sp = request.nextUrl.searchParams;

  try {
    const rawSort = sp.get("sort") ?? "featured";
    const sort: ProductSortOption = VALID_SORTS.has(rawSort as ProductSortOption)
      ? (rawSort as ProductSortOption)
      : "featured";

    const minPriceRaw = sp.get("minPrice");
    const maxPriceRaw = sp.get("maxPrice");

    const products = await getProducts({
      category: sp.get("category") ?? undefined,
      brand: sp.get("brand") ?? undefined,
      q: sp.get("q") ?? undefined,
      spec: sp.get("spec") ?? undefined,
      minPrice: minPriceRaw ? Number(minPriceRaw) : undefined,
      maxPrice: maxPriceRaw ? Number(maxPriceRaw) : undefined,
      flashOnly: sp.get("flashOnly") === "true",
      inStock: sp.get("inStock") === "true",
      sort,
    });

    return NextResponse.json({
      products,
      total: products.length,
    });
  } catch (error) {
    console.error("[API /products] Error:", error);
    return NextResponse.json(
      { error: "No se pudieron consultar los productos." },
      { status: 500 }
    );
  }
}
