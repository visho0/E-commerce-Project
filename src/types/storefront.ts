export type CategorySlug =
  | "all"
  | "pc-gamer"
  | "monitores"
  | "mouse"
  | "teclados"
  | "laptops"
  | "audifonos"
  | "componentes";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductImageItem {
  url: string;
  altText: string | null;
  isPrimary: boolean;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  brand: string;
  brandSlug: string;
  category: Exclude<CategorySlug, "all">;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  images?: ProductImageItem[];
  isFlashSale?: boolean;
  flashSaleEndsAt?: string | null;
  badge?: string;
  stock: number;
  shortDesc: string;
  specs: ProductSpec[];
}

export interface ProductReviewItem {
  id: string;
  authorName: string;
  authorAvatarBg: string | null;
  rating: number;
  comment: string | null;
  isVerifiedPurchase: boolean;
  createdAt: string;
}

export interface ProductDetail extends Product {
  reviews: ProductReviewItem[];
  relatedProducts: Product[];
}

export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  priceHighlight: string;
  priceSuffix: string;
  ctaLabel: string;
  targetCategory: CategorySlug;
  image: string;
}

export interface CategoryStripItem {
  slug: Exclude<CategorySlug, "all">;
  label: string;
  description?: string | null;
  count: number;
}

export interface BrandOption {
  slug: string;
  name: string;
  count: number;
}

export type ProductSortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "discount"
  | "rating";

export interface ProductFilterParams {
  category?: string;
  brand?: string;
  q?: string;
  spec?: string;
  minPrice?: number;
  maxPrice?: number;
  flashOnly?: boolean;
  inStock?: boolean;
  sort?: ProductSortOption;
}
