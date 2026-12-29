"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Plus, ShoppingCart, Star } from "lucide-react";
import type { Product } from "@/types/storefront";
import { useCart } from "@/context/cart-context";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="group flex flex-col rounded-2xl bg-white transition-all">
      {/* Image Box matching reference #f5f6f7 rounded card */}
      <div className="relative aspect-[4/3.7] w-full overflow-hidden rounded-2xl bg-[#f5f6f7] p-4">
        {product.discountPercent && (
          <span className="absolute top-3 right-3 z-10 rounded-full bg-[#14b8a6] px-2.5 py-0.5 text-[11px] font-bold text-white shadow-2xs">
            -{product.discountPercent}%
          </span>
        )}

        {product.badge && !product.discountPercent && (
          <span className="absolute top-3 left-3 z-10 rounded-full bg-[#08332e] px-2.5 py-0.5 text-[11px] font-semibold text-white">
            {product.badge}
          </span>
        )}

        {onQuickView ? (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="relative block h-full w-full cursor-pointer"
            aria-label={`Ver detalles de ${product.name}`}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ) : (
          <Link
            href={`/productos/${product.slug}`}
            className="relative block h-full w-full"
            aria-label={`Ver detalles de ${product.name}`}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
        )}

        {/* Hover Quick Actions */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-center gap-2 opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
          {onQuickView ? (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white/95 px-3 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-xs hover:bg-white cursor-pointer"
            >
              <Eye className="size-3.5" />
              <span>Specs</span>
            </button>
          ) : (
            <Link
              href={`/productos/${product.slug}`}
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white/95 px-3 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-xs hover:bg-white"
            >
              <Eye className="size-3.5" />
              <span>Ver ficha</span>
            </Link>
          )}
          <button
            type="button"
            disabled={product.stock <= 0}
            onClick={() => addToCart(product, 1)}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#08332e] px-3.5 text-xs font-semibold text-white shadow-sm hover:bg-[#0d4a43] disabled:opacity-50 cursor-pointer"
          >
            <Plus className="size-3.5" />
            <span>{product.stock > 0 ? "Agregar" : "Agotado"}</span>
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col pt-3">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500">
          <span className="uppercase tracking-wider">{product.brand}</span>
          <span className="inline-flex items-center gap-1 text-slate-600">
            <Star className="size-3 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-slate-800">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-slate-400">({product.reviewsCount})</span>
          </span>
        </div>

        <Link
          href={`/productos/${product.slug}`}
          className="mt-1 text-left text-sm font-semibold leading-snug text-slate-900 line-clamp-2 hover:text-[#08332e] transition-colors"
        >
          {product.name}
        </Link>

        <div className="mt-auto flex items-center justify-between pt-2.5">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-extrabold text-slate-900">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs font-medium text-slate-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={product.stock <= 0}
            onClick={() => addToCart(product, 1)}
            aria-label={`Agregar ${product.name} al carrito`}
            className="inline-flex size-8 items-center justify-center rounded-full bg-[#f4f5f6] text-slate-700 transition-colors hover:bg-[#08332e] hover:text-white disabled:opacity-40 cursor-pointer md:hidden"
          >
            <ShoppingCart className="size-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
