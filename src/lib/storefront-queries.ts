import { and, or } from "@prisma/orm-postgres/orm-client";
import { db } from "@/prisma/db";
import type {
  BrandOption,
  CategorySlug,
  CategoryStripItem,
  HeroSlide,
  Product,
  ProductDetail,
  ProductFilterParams,
  ProductReviewItem,
} from "@/types/storefront";

const VALID_CATEGORY_SLUGS = new Set<string>([
  "pc-gamer",
  "monitores",
  "mouse",
  "teclados",
  "laptops",
  "audifonos",
  "componentes",
]);

function toCategorySlug(slug: string): Exclude<CategorySlug, "all"> {
  if (VALID_CATEGORY_SLUGS.has(slug)) {
    return slug as Exclude<CategorySlug, "all">;
  }
  return "componentes";
}

function toHeroCategorySlug(slug: string | null | undefined): CategorySlug {
  if (slug && VALID_CATEGORY_SLUGS.has(slug)) {
    return slug as CategorySlug;
  }
  return "all";
}

interface RawPromotionItemWithPromo {
  discountPercent: number;
  promoPrice: string;
  promotion: {
    type: "FLASH_SALE" | "CAMPAIGN";
    startsAt: Date;
    endsAt: Date;
    isActive: boolean;
  };
}

interface RawProductRow {
  id: string;
  sku: string;
  slug: string;
  name: string;
  shortDesc: string | null;
  price: string;
  originalPrice: string | null;
  stock: number;
  badge: string | null;
  brand: {
    slug: string;
    name: string;
  };
  category: {
    slug: string;
    name: string;
  };
  images: {
    url: string;
    altText: string | null;
    isPrimary: boolean;
    sortOrder: number;
  }[];
  specs: {
    label: string;
    value: string;
    sortOrder: number;
  }[];
  reviews: {
    rating: number;
  }[];
  promotionItems: RawPromotionItemWithPromo[];
}

function mapProductRow(row: RawProductRow, now = new Date()): Product {
  const activeFlashItem = row.promotionItems.find(
    (pi) =>
      pi.promotion.isActive &&
      pi.promotion.type === "FLASH_SALE" &&
      pi.promotion.startsAt <= now &&
      pi.promotion.endsAt > now
  );

  const basePrice = Number(row.price);
  const price = activeFlashItem ? Number(activeFlashItem.promoPrice) : basePrice;
  const originalPrice =
    row.originalPrice !== null ? Number(row.originalPrice) : undefined;

  let discountPercent: number | undefined;
  if (activeFlashItem) {
    discountPercent = activeFlashItem.discountPercent;
  } else if (originalPrice && originalPrice > price) {
    discountPercent = Math.round(((originalPrice - price) / originalPrice) * 100);
  }

  const reviewsCount = row.reviews.length;
  const rating =
    reviewsCount > 0
      ? Number(
          (
            row.reviews.reduce((sum, r) => sum + r.rating, 0) / reviewsCount
          ).toFixed(1)
        )
      : 5.0;

  const sortedImages = [...row.images].sort((a, b) => a.sortOrder - b.sortOrder);
  const primaryImage =
    sortedImages.find((img) => img.isPrimary)?.url ??
    sortedImages[0]?.url ??
    "/images/prod-monitor.svg";

  const sortedSpecs = [...row.specs]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((s) => ({ label: s.label, value: s.value }));

  return {
    id: row.id,
    sku: row.sku,
    slug: row.slug,
    name: row.name,
    brand: row.brand.name,
    brandSlug: row.brand.slug,
    category: toCategorySlug(row.category.slug),
    categoryLabel: row.category.name,
    price,
    originalPrice,
    discountPercent,
    rating,
    reviewsCount,
    image: primaryImage,
    images: sortedImages.map((img) => ({
      url: img.url,
      altText: img.altText,
      isPrimary: img.isPrimary,
    })),
    isFlashSale: Boolean(activeFlashItem),
    flashSaleEndsAt: activeFlashItem
      ? activeFlashItem.promotion.endsAt.toISOString()
      : null,
    badge: row.badge ?? undefined,
    stock: row.stock,
    shortDesc: row.shortDesc ?? "",
    specs: sortedSpecs,
  };
}

export async function getHeroSlides(): Promise<HeroSlide[]> {
  const rows = await db.orm.public.HeroSlide.where({ isActive: true })
    .include("targetCategory")
    .orderBy((s) => s.sortOrder.asc())
    .all();

  return rows.map((slide) => ({
    id: slide.id,
    badge: slide.badge ?? "DESTACADO",
    title: slide.title,
    subtitle: slide.subtitle ?? "",
    priceLabel: slide.priceLabel ?? "Desde",
    priceHighlight: slide.priceHighlight ?? "",
    priceSuffix: slide.priceSuffix ?? "",
    ctaLabel: slide.ctaLabel ?? "Ver más",
    targetCategory: toHeroCategorySlug(slide.targetCategory?.slug),
    image: slide.imageUrl,
  }));
}

export async function getCategoriesWithCounts(): Promise<CategoryStripItem[]> {
  const rows = await db.orm.public.Category.where({ isActive: true })
    .include("products", (p) => p.where({ isActive: true }).count())
    .orderBy((c) => c.displayOrder.asc())
    .all();

  return rows.map((cat) => ({
    slug: toCategorySlug(cat.slug),
    label: cat.name,
    description: cat.description,
    count: cat.products,
  }));
}

export async function getBrandsWithCounts(): Promise<BrandOption[]> {
  const rows = await db.orm.public.Brand.where({ isActive: true })
    .include("products", (p) => p.where({ isActive: true }).count())
    .orderBy((b) => b.name.asc())
    .all();

  return rows
    .filter((b) => b.products > 0)
    .map((b) => ({
      slug: b.slug,
      name: b.name,
      count: b.products,
    }));
}

export async function getActiveFlashSaleInfo(): Promise<{
  name: string;
  endsAt: string;
  remainingSeconds: number;
} | null> {
  const now = new Date();
  const promo = await db.orm.public.Promotion.where((p) =>
    and(
      p.type.eq("FLASH_SALE"),
      p.isActive.eq(true),
      p.startsAt.lte(now),
      p.endsAt.gt(now)
    )
  )
    .orderBy((p) => p.endsAt.asc())
    .first();

  if (!promo) return null;
  return {
    name: promo.name,
    endsAt: promo.endsAt.toISOString(),
    remainingSeconds: Math.max(
      0,
      Math.floor((promo.endsAt.getTime() - now.getTime()) / 1000)
    ),
  };
}

export async function getProducts(
  filters: ProductFilterParams = {}
): Promise<Product[]> {
  const q = filters.q?.trim();
  const specQuery = filters.spec?.trim();
  const categorySlug =
    filters.category && filters.category !== "all" ? filters.category : undefined;
  const brandSlug =
    filters.brand && filters.brand !== "all" ? filters.brand : undefined;

  let query = db.orm.public.Product.where((p) => p.isActive.eq(true));

  if (filters.inStock) {
    query = query.where((p) => p.stock.gt(0));
  }

  if (categorySlug) {
    query = query.where((p) => p.category.some((c) => c.slug.eq(categorySlug)));
  }

  if (brandSlug) {
    query = query.where((p) => p.brand.some((b) => b.slug.eq(brandSlug)));
  }

  if (filters.minPrice !== undefined && !Number.isNaN(filters.minPrice)) {
    query = query.where((p) => p.price.gte(filters.minPrice!.toFixed(2)));
  }

  if (filters.maxPrice !== undefined && !Number.isNaN(filters.maxPrice)) {
    query = query.where((p) => p.price.lte(filters.maxPrice!.toFixed(2)));
  }

  if (q) {
    const pattern = `%${q}%`;
    query = query.where((p) =>
      or(
        p.name.ilike(pattern),
        p.sku.ilike(pattern),
        p.shortDesc.ilike(pattern),
        p.brand.some((b) => b.name.ilike(pattern)),
        p.category.some((c) => c.name.ilike(pattern)),
        p.specs.some((s) => or(s.label.ilike(pattern), s.value.ilike(pattern)))
      )
    );
  }

  if (specQuery) {
    const specPattern = `%${specQuery}%`;
    query = query.where((p) =>
      p.specs.some((s) =>
        or(s.value.ilike(specPattern), s.label.ilike(specPattern))
      )
    );
  }

  const rows = await query
    .include("brand")
    .include("category")
    .include("images", (img) => img.orderBy((i) => i.sortOrder.asc()))
    .include("specs", (s) => s.orderBy((sp) => sp.sortOrder.asc()))
    .include("reviews", (r) => r.select("rating"))
    .include("promotionItems", (pi) => pi.include("promotion"))
    .orderBy((p) => p.createdAt.asc())
    .all();

  const now = new Date();
  let products = rows.map((row) => mapProductRow(row, now));

  if (filters.flashOnly) {
    products = products.filter((p) => p.isFlashSale);
  }

  const sort = filters.sort ?? "featured";
  if (sort === "price-asc") {
    products.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    products.sort((a, b) => b.price - a.price);
  } else if (sort === "discount") {
    products.sort(
      (a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0)
    );
  } else if (sort === "rating") {
    products.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
  }

  return products;
}

export async function getProductBySlug(
  slug: string
): Promise<ProductDetail | null> {
  const row = await db.orm.public.Product.where((p) =>
    and(p.slug.eq(slug), p.isActive.eq(true))
  )
    .include("brand")
    .include("category")
    .include("images", (img) => img.orderBy((i) => i.sortOrder.asc()))
    .include("specs", (s) => s.orderBy((sp) => sp.sortOrder.asc()))
    .include("reviews", (r) =>
      r.include("user").orderBy((rev) => rev.createdAt.desc())
    )
    .include("promotionItems", (pi) => pi.include("promotion"))
    .first();

  if (!row) return null;

  const now = new Date();
  const baseProduct = mapProductRow(row, now);

  const reviews: ProductReviewItem[] = row.reviews.map((rev) => ({
    id: rev.id,
    authorName: rev.user.name,
    authorAvatarBg: rev.user.avatarBg,
    rating: rev.rating,
    comment: rev.comment,
    isVerifiedPurchase: rev.isVerifiedPurchase,
    createdAt: rev.createdAt.toISOString(),
  }));

  const relatedRows = await db.orm.public.Product.where((p) =>
    and(
      p.isActive.eq(true),
      p.categoryId.eq(row.categoryId),
      p.id.neq(row.id)
    )
  )
    .include("brand")
    .include("category")
    .include("images", (img) => img.orderBy((i) => i.sortOrder.asc()))
    .include("specs", (s) => s.orderBy((sp) => sp.sortOrder.asc()))
    .include("reviews", (r) => r.select("rating"))
    .include("promotionItems", (pi) => pi.include("promotion"))
    .limit(4)
    .all();

  return {
    ...baseProduct,
    reviews,
    relatedProducts: relatedRows.map((r) => mapProductRow(r, now)),
  };
}

export async function getSpecFacets(
  categorySlug?: string
): Promise<{ label: string; values: string[] }[]> {
  let query = db.orm.public.Product.where((p) => p.isActive.eq(true));
  if (categorySlug && categorySlug !== "all") {
    query = query.where((p) => p.category.some((c) => c.slug.eq(categorySlug)));
  }

  const rows = await query
    .select("id")
    .include("specs", (s) => s.orderBy((sp) => sp.sortOrder.asc()))
    .all();

  const grouped = new Map<string, Set<string>>();
  for (const row of rows) {
    for (const spec of row.specs) {
      let set = grouped.get(spec.label);
      if (!set) {
        set = new Set<string>();
        grouped.set(spec.label, set);
      }
      set.add(spec.value);
    }
  }

  return Array.from(grouped.entries())
    .slice(0, 6)
    .map(([label, values]) => ({
      label,
      values: Array.from(values).slice(0, 6),
    }));
}
