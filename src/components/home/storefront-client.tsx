"use client";

import { useState } from "react";
import type {
  CategoryStripItem,
  HeroSlide,
  Product,
} from "@/types/storefront";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { CategoryStrip } from "@/components/home/category-strip";
import { FlashSaleSection } from "@/components/home/flash-sale-section";
import { CatalogSection } from "@/components/home/catalog-section";
import { PromoBanners } from "@/components/home/promo-banners";
import { ProductQuickView } from "@/components/products/product-quick-view";

interface StorefrontClientProps {
  heroSlides: HeroSlide[];
  categories: CategoryStripItem[];
  products: Product[];
  flashSaleEndsAt: string | null;
  initialFlashSecondsLeft: number;
}

export function StorefrontClient({
  heroSlides,
  categories,
  products,
  flashSaleEndsAt,
  initialFlashSecondsLeft,
}: StorefrontClientProps) {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );

  return (
    <main className="flex-1 bg-white">
      <HeroCarousel slides={heroSlides} />
      <CategoryStrip categories={categories} />
      <FlashSaleSection
        products={products}
        endsAt={flashSaleEndsAt}
        initialSecondsLeft={initialFlashSecondsLeft}
        onQuickView={setQuickViewProduct}
      />
      <CatalogSection
        products={products}
        categories={categories}
        onQuickView={setQuickViewProduct}
      />
      <PromoBanners />
      <ProductQuickView
        product={quickViewProduct}
        open={Boolean(quickViewProduct)}
        onOpenChange={(open) => {
          if (!open) setQuickViewProduct(null);
        }}
      />
    </main>
  );
}
