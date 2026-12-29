"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingCart,
  Star,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import type { Product } from "@/types/storefront";
import { useCart } from "@/context/cart-context";

interface ProductQuickViewProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductQuickView({
  product,
  open,
  onOpenChange,
}: ProductQuickViewProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAdd = () => {
    addToCart(product, quantity);
    setQuantity(1);
    onOpenChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(val) => {
        if (!val) setQuantity(1);
        onOpenChange(val);
      }}
    >
      <DialogContent className="sm:max-w-2xl p-0 overflow-hidden rounded-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Product Image */}
          <div className="relative flex min-h-[260px] items-center justify-center bg-[#f5f6f7] p-6">
            {product.discountPercent && (
              <Badge className="absolute top-4 left-4 rounded-full bg-[#14b8a6] px-3 py-1 text-xs font-bold text-white border-0">
                -{product.discountPercent}% OFF
              </Badge>
            )}
            <div className="relative size-56 sm:size-64">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Right: Specs & Purchase */}
          <div className="flex flex-col p-6">
            <DialogHeader className="text-left">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#14b8a6]">
                <span>{product.brand}</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500">{product.categoryLabel}</span>
              </div>
              <DialogTitle className="mt-1 text-xl font-bold leading-snug text-slate-900">
                {product.name}
              </DialogTitle>
            </DialogHeader>

            <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                <Star className="size-3.5 fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)}
              </span>
              <span>({product.reviewsCount} reseñas)</span>
              <span className="text-slate-300">|</span>
              <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                <CheckCircle2 className="size-3.5" />
                {product.stock} en stock
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="text-2xl font-extrabold text-slate-900">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-slate-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {product.shortDesc}
            </p>

            <Separator className="my-4" />

            {/* Hardware Specs Table */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Especificaciones Técnicas
              </h4>
              <dl className="grid grid-cols-1 gap-1.5 text-xs">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between rounded-lg bg-[#f5f6f7] px-3 py-1.5"
                  >
                    <dt className="font-medium text-slate-500">{spec.label}</dt>
                    <dd className="font-semibold text-slate-900 text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="mt-6 flex items-center gap-3">
              <div className="inline-flex h-10 items-center rounded-full border border-gray-200 bg-[#f8f9fa] px-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex size-8 items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                  aria-label="Restar"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="w-7 text-center text-sm font-bold text-slate-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock, q + 1))
                  }
                  className="flex size-8 items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                  aria-label="Sumar"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>

              <Button
                type="button"
                disabled={product.stock <= 0}
                onClick={handleAdd}
                className="h-10 flex-1 rounded-full bg-[#08332e] text-sm font-semibold text-white hover:bg-[#0d4a43] gap-2 cursor-pointer"
              >
                <ShoppingCart className="size-4" />
                Agregar al Carrito
              </Button>
            </div>

            <Link
              href={`/productos/${product.slug}`}
              onClick={() => onOpenChange(false)}
              className="mt-3 inline-flex items-center justify-center gap-1 text-xs font-semibold text-[#08332e] hover:text-[#14b8a6] transition-colors"
            >
              <span>Ver página completa y reseñas</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
