import { Suspense } from "react";
import { connection } from "next/server";
import { StorefrontClient } from "@/components/home/storefront-client";
import {
  getActiveFlashSaleInfo,
  getCategoriesWithCounts,
  getHeroSlides,
  getProducts,
} from "@/lib/storefront-queries";

function HomeSkeleton() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
      <div className="h-[250px] w-full animate-pulse rounded-2xl bg-slate-100" />
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-16 animate-pulse rounded-xl bg-slate-100"
          />
        ))}
      </div>
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div
            key={idx}
            className="h-64 animate-pulse rounded-2xl bg-slate-100"
          />
        ))}
      </div>
    </main>
  );
}

async function HomeContent() {
  await connection();

  const [heroSlides, categories, flashSale, products] = await Promise.all([
    getHeroSlides(),
    getCategoriesWithCounts(),
    getActiveFlashSaleInfo(),
    getProducts(),
  ]);

  const initialFlashSecondsLeft = flashSale?.remainingSeconds ?? 0;

  return (
    <StorefrontClient
      heroSlides={heroSlides}
      categories={categories}
      products={products}
      flashSaleEndsAt={flashSale?.endsAt ?? null}
      initialFlashSecondsLeft={initialFlashSecondsLeft}
    />
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <HomeContent />
    </Suspense>
  );
}
