"use client";

import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart } from "@/context/cart-context";

const FREE_SHIPPING_THRESHOLD = 100;

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    totalItems,
  } = useCart();

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="flex w-full flex-col p-0 sm:max-w-md">
        <SheetHeader className="border-b border-gray-100 px-6 py-4">
          <SheetTitle className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <ShoppingBag className="size-5 text-[#08332e]" />
            Tu Carrito ({totalItems})
          </SheetTitle>
        </SheetHeader>

        {/* Free Shipping Banner */}
        <div className="bg-[#f5f6f7] px-6 py-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
            <Truck className="size-4 shrink-0 text-[#14b8a6]" />
            {remainingForFreeShipping === 0 ? (
              <span className="text-[#08332e] font-semibold">
                ¡Felicidades! Tienes envío gratis asegurado.
              </span>
            ) : (
              <span>
                Agrega{" "}
                <strong className="text-[#08332e]">
                  ${remainingForFreeShipping.toFixed(2)}
                </strong>{" "}
                más para obtener envío gratis.
              </span>
            )}
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-[#14b8a6] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex size-16 items-center justify-center rounded-2xl bg-[#f5f6f7] text-slate-400">
                <ShoppingBag className="size-8" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                Tu carrito está vacío
              </h3>
              <p className="mt-1 max-w-xs text-sm text-slate-500">
                Explora nuestras ofertas flash en monitores, teclados mecánicos, mouse gamer y PCs armadas.
              </p>
              <Button
                type="button"
                onClick={() => setCartOpen(false)}
                className="mt-5 rounded-full bg-[#08332e] px-6 text-white hover:bg-[#0c463e] cursor-pointer"
              >
                Seguir Explorando
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-3.5 rounded-xl border border-gray-100 bg-white p-3"
                >
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-[#f5f6f7]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain p-1.5"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-medium text-[#14b8a6] uppercase tracking-wide">
                          {product.brand}
                        </p>
                        <h4 className="line-clamp-2 text-sm font-semibold text-slate-900 leading-snug">
                          {product.name}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Eliminar ${product.name}`}
                        className="text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-gray-200 bg-[#f8f9fa]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label="Disminuir cantidad"
                          className="flex size-7 items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold text-slate-900">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          aria-label="Aumentar cantidad"
                          className="flex size-7 items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-slate-900">
                        ${(product.price * quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart Footer */}
        {items.length > 0 && (
          <SheetFooter className="border-t border-gray-100 bg-white px-6 py-4 flex-col gap-3">
            <div className="w-full space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-500">
                <span>Envío estimado</span>
                <span className="font-medium text-slate-900">
                  {remainingForFreeShipping === 0 ? "Gratis" : "$9.99"}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between pt-1 text-base font-bold text-slate-900">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex w-full flex-col gap-2">
              <Button
                type="button"
                onClick={() => {
                  alert(
                    "Fase 1 (UI Demo): La lógica de checkout y órdenes con Prisma + PostgreSQL se conectará en la Fase 3."
                  );
                }}
                className="h-11 w-full rounded-full bg-[#08332e] text-sm font-semibold text-white hover:bg-[#0c463e] cursor-pointer"
              >
                Continuar al Checkout
              </Button>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-medium text-slate-400 hover:text-slate-600 py-1 cursor-pointer"
              >
                Vaciar carrito
              </button>
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
