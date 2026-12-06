"use client";

import { useState } from "react";
import type { Product } from "@/data/mock-products";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { CategoryStrip } from "@/components/home/category-strip";
import { FlashSaleSection } from "@/components/home/flash-sale-section";
import { CatalogSection } from "@/components/home/catalog-section";
import { PromoBanners } from "@/components/home/promo-banners";
import { ProductQuickView } from "@/components/products/product-quick-view";

export function StorefrontClient() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  return (
    <main className="flex-1 bg-white">
      <HeroCarousel />
      <CategoryStrip />
      <FlashSaleSection onQuickView={setQuickViewProduct} />
      <CatalogSection onQuickView={setQuickViewProduct} />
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
