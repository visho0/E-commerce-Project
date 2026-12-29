"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import type { Product } from "@/types/storefront";

export function ProductPurchaseBox({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="inline-flex h-11 items-center rounded-full border border-slate-200 bg-[#f8f9fa] px-1.5">
        <button
          type="button"
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          className="flex size-8 items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
          aria-label="Disminuir cantidad"
        >
          <Minus className="size-4" />
        </button>
        <span className="w-8 text-center text-sm font-bold text-slate-900">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() =>
            setQuantity((q) => Math.min(Math.max(1, product.stock), q + 1))
          }
          className="flex size-8 items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
          aria-label="Aumentar cantidad"
        >
          <Plus className="size-4" />
        </button>
      </div>

      <Button
        type="button"
        disabled={product.stock <= 0}
        onClick={() => addToCart(product, quantity)}
        className="h-11 flex-1 min-w-[200px] rounded-full bg-[#08332e] px-6 text-sm font-semibold text-white hover:bg-[#0d4a43] gap-2 cursor-pointer"
      >
        <ShoppingCart className="size-4" />
        <span>
          {product.stock > 0 ? "Agregar al Carrito" : "Sin Stock"}
        </span>
      </Button>
    </div>
  );
}
