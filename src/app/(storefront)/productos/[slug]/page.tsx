import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import {
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Star,
  Truck,
  Wrench,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ProductCard } from "@/components/products/product-card";
import { ProductPurchaseBox } from "@/components/products/product-purchase-box";
import { getProductBySlug } from "@/lib/storefront-queries";

function ProductDetailSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="h-[420px] animate-pulse rounded-3xl bg-slate-100" />
        <div className="space-y-4">
          <div className="h-6 w-32 animate-pulse rounded bg-slate-100" />
          <div className="h-10 w-3/4 animate-pulse rounded bg-slate-100" />
          <div className="h-24 w-full animate-pulse rounded bg-slate-100" />
          <div className="h-48 w-full animate-pulse rounded-2xl bg-slate-100" />
        </div>
      </div>
    </div>
  );
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-[#08332e]">
          Inicio
        </Link>
        <ChevronRight className="size-3.5" />
        <Link
          href={`/categorias/${product.category}`}
          className="hover:text-[#08332e]"
        >
          {product.categoryLabel}
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="truncate font-semibold text-slate-900">
          {product.name}
        </span>
      </nav>

      {/* Main Product Split */}
      <section className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Image Box */}
        <div className="lg:col-span-6">
          <div className="relative flex aspect-square max-h-[480px] w-full items-center justify-center overflow-hidden rounded-3xl bg-[#f5f6f7] p-8">
            {product.discountPercent && (
              <Badge className="absolute top-5 left-5 rounded-full bg-[#14b8a6] px-3.5 py-1 text-xs font-bold text-white border-0">
                -{product.discountPercent}% OFF
              </Badge>
            )}
            {product.badge && (
              <Badge className="absolute top-5 right-5 rounded-full bg-[#08332e] px-3.5 py-1 text-xs font-semibold text-white border-0">
                {product.badge}
              </Badge>
            )}
            <div className="relative h-full w-full">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                className="object-contain p-4"
              />
            </div>
          </div>
        </div>

        {/* Purchase & Specs */}
        <div className="flex flex-col lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#14b8a6]">
            <span>{product.brand}</span>
            <span className="text-slate-300">•</span>
            <Link
              href={`/categorias/${product.category}`}
              className="text-slate-500 hover:text-[#08332e]"
            >
              {product.categoryLabel}
            </Link>
            <span className="text-slate-300">•</span>
            <span className="font-mono text-slate-400">SKU {product.sku}</span>
          </div>

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
              <Star className="size-4 fill-amber-400 text-amber-400" />
              {product.rating.toFixed(1)}
            </span>
            <span>({product.reviewsCount} reseñas)</span>
            <span className="text-slate-300">|</span>
            <span
              className={`inline-flex items-center gap-1 font-semibold ${
                product.stock > 0 ? "text-emerald-700" : "text-rose-600"
              }`}
            >
              <CheckCircle2 className="size-4" />
              {product.stock > 0
                ? `${product.stock} unidades disponibles`
                : "Agotado temporalmente"}
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-slate-900">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-base text-slate-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            {product.shortDesc}
          </p>

          <div className="mt-6">
            <ProductPurchaseBox product={product} />
          </div>

          {/* Guarantees */}
          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="flex items-center gap-2 rounded-xl bg-[#f8f9fa] px-3 py-2.5 text-xs text-slate-700">
              <Truck className="size-4 shrink-0 text-[#14b8a6]" />
              <span>Envío gratis &gt;$100</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-[#f8f9fa] px-3 py-2.5 text-xs text-slate-700">
              <ShieldCheck className="size-4 shrink-0 text-[#14b8a6]" />
              <span>Garantía oficial</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-[#f8f9fa] px-3 py-2.5 text-xs text-slate-700">
              <Wrench className="size-4 shrink-0 text-[#14b8a6]" />
              <span>Soporte técnico</span>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Technical Specifications */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Especificaciones Técnicas
            </h2>
            <dl className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col justify-between rounded-xl bg-[#f5f6f7] px-3.5 py-2.5"
                >
                  <dt className="font-medium text-slate-500">{spec.label}</dt>
                  <dd className="mt-0.5 font-bold text-slate-900">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="mt-14 border-t border-slate-100 pt-10">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#14b8a6]">
              Opiniones verificadas
            </span>
            <h2 className="mt-1 text-xl font-extrabold text-slate-900">
              Reseñas de Clientes ({product.reviews.length})
            </h2>
          </div>
        </div>

        {product.reviews.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">
            Este producto aún no tiene reseñas registradas.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {product.reviews.map((rev) => (
              <article
                key={rev.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex size-9 items-center justify-center rounded-full text-xs font-bold ${
                        rev.authorAvatarBg ?? "bg-[#08332e] text-white"
                      }`}
                    >
                      {rev.authorName
                        .split(" ")
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        {rev.authorName}
                      </p>
                      {rev.isVerifiedPurchase && (
                        <p className="text-[11px] font-medium text-emerald-700">
                          Compra verificada
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`size-3.5 ${
                          i < rev.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                {rev.comment && (
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {rev.comment}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Related Products */}
      {product.relatedProducts.length > 0 && (
        <section className="mt-14 border-t border-slate-100 pt-10">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900">
              Más en {product.categoryLabel}
            </h2>
            <Link
              href={`/categorias/${product.category}`}
              className="text-xs font-semibold text-[#08332e] hover:text-[#14b8a6]"
            >
              Ver categoría completa →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {product.relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
