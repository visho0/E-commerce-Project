"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  AlertTriangle,
  CheckCircle2,
  Edit3,
  Eye,
  Package,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  PRODUCTS,
  type CategorySlug,
  type Product,
} from "@/data/mock-products";
import { AdminKpiCard, formatUSD } from "./admin-shared";

interface AdminProductsViewProps {
  globalSearch: string;
}

const CATEGORY_TABS: { slug: CategorySlug; label: string }[] = [
  { slug: "all", label: "Todos" },
  { slug: "pc-gamer", label: "PC Gamer" },
  { slug: "monitores", label: "Monitores" },
  { slug: "teclados", label: "Teclados" },
  { slug: "mouse", label: "Mouse" },
  { slug: "laptops", label: "Laptops" },
  { slug: "audifonos", label: "Audífonos" },
  { slug: "componentes", label: "Componentes" },
];

export function AdminProductsView({ globalSearch }: AdminProductsViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategorySlug>("all");
  const [stockFilter, setStockFilter] = useState<"all" | "low" | "flash">("all");
  const [localSearch, setLocalSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const combinedQuery = (localSearch || globalSearch).trim().toLowerCase();

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (categoryFilter !== "all" && product.category !== categoryFilter) {
        return false;
      }
      if (stockFilter === "low" && product.stock >= 12) return false;
      if (stockFilter === "flash" && !product.isFlashSale) return false;
      if (!combinedQuery) return true;
      return (
        product.name.toLowerCase().includes(combinedQuery) ||
        product.brand.toLowerCase().includes(combinedQuery) ||
        product.id.toLowerCase().includes(combinedQuery) ||
        product.categoryLabel.toLowerCase().includes(combinedQuery)
      );
    });
  }, [categoryFilter, stockFilter, combinedQuery]);

  const totalInventoryValue = PRODUCTS.reduce(
    (sum, p) => sum + p.price * p.stock,
    0
  );
  const lowStockCount = PRODUCTS.filter((p) => p.stock < 12).length;
  const flashCount = PRODUCTS.filter((p) => p.isFlashSale).length;

  const openCreateModal = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminKpiCard
          label="Total de Productos"
          value={`${PRODUCTS.length}`}
          delta="+2 nuevos"
          sublabel="este mes"
          icon={Package}
        />
        <AdminKpiCard
          label="En Oferta Flash"
          value={`${flashCount}`}
          delta="28% prom."
          sublabel="descuento activo"
          icon={Zap}
        />
        <AdminKpiCard
          label="Alertas de Stock"
          value={`${lowStockCount}`}
          delta="< 12 uds"
          positive={false}
          sublabel="requiere reposición"
          icon={AlertTriangle}
        />
        <AdminKpiCard
          label="Valor Inventario"
          value={formatUSD(totalInventoryValue)}
          delta="+6.4%"
          sublabel="164 unidades totales"
          icon={Sparkles}
        />
      </div>

      {/* Filters & Action Bar */}
      <Card className="border-slate-200/80 shadow-2xs ring-1 ring-slate-200/70">
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Buscar por nombre, marca o SKU..."
                className="h-9 rounded-full bg-slate-50 pl-9 text-xs"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-xs">
                {[
                  { id: "all", label: "Todos" },
                  { id: "flash", label: "Ofertas Flash" },
                  { id: "low", label: "Stock Bajo" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setStockFilter(opt.id as "all" | "low" | "flash")
                    }
                    className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                      stockFilter === opt.id
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <Button
                type="button"
                onClick={openCreateModal}
                className="h-9 rounded-full bg-[#08332e] px-4 text-xs font-semibold text-white hover:bg-[#05221f] cursor-pointer"
              >
                <Plus className="size-3.5" />
                <span>Nuevo Producto</span>
              </Button>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3">
            {CATEGORY_TABS.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategoryFilter(cat.slug)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  categoryFilter === cat.slug
                    ? "bg-[#08332e] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Products Data Table */}
      <Card className="border-slate-200/80 shadow-2xs ring-1 ring-slate-200/70 overflow-hidden py-0">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3.5">Producto</th>
                <th className="px-4 py-3.5">Categoría</th>
                <th className="px-4 py-3.5">Precio</th>
                <th className="px-4 py-3.5">Stock</th>
                <th className="px-4 py-3.5">Estado</th>
                <th className="px-5 py-3.5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredProducts.map((product) => {
                const isLowStock = product.stock < 12;
                const stockPct = Math.min(100, Math.round((product.stock / 35) * 100));

                return (
                  <tr
                    key={product.id}
                    className="transition-colors hover:bg-slate-50/70"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-slate-50 ring-1 ring-slate-200/70">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-contain p-1.5"
                          />
                        </div>
                        <div className="min-w-0 max-w-xs">
                          <p className="truncate font-semibold text-slate-900">
                            {product.name}
                          </p>
                          <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-500">
                            <span>{product.brand}</span>
                            <span>•</span>
                            <span className="font-mono uppercase text-slate-400">
                              {product.id}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                        {product.categoryLabel}
                      </span>
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="font-mono font-bold text-slate-900">
                        {formatUSD(product.price)}
                      </div>
                      {product.originalPrice && (
                        <div className="mt-0.5 flex items-center gap-1.5 text-[11px]">
                          <span className="font-mono text-slate-400 line-through">
                            {formatUSD(product.originalPrice)}
                          </span>
                          <span className="rounded bg-rose-50 px-1 font-semibold text-rose-600">
                            -{product.discountPercent}%
                          </span>
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="w-28 space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span
                            className={`font-mono font-bold ${
                              isLowStock ? "text-amber-700" : "text-slate-700"
                            }`}
                          >
                            {product.stock} uds
                          </span>
                          <span className="text-slate-400">
                            {isLowStock ? "Bajo" : "Óptimo"}
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full ${
                              isLowStock ? "bg-amber-500" : "bg-[#14b8a6]"
                            }`}
                            style={{ width: `${stockPct}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
                          <CheckCircle2 className="size-3" />
                          Activo
                        </span>
                        {product.isFlashSale && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700 ring-1 ring-rose-200/80">
                            <Zap className="size-2.5 fill-current" />
                            Flash
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => openEditModal(product)}
                          title="Editar diseño de producto"
                          className="text-slate-600 hover:text-[#08332e] cursor-pointer"
                        >
                          <Edit3 className="size-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => openEditModal(product)}
                          title="Vista previa"
                          className="text-slate-500 hover:text-slate-900 cursor-pointer"
                        >
                          <Eye className="size-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          title="Archivar producto"
                          className="text-slate-400 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="size-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredProducts.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-sm text-slate-500"
                  >
                    No se encontraron productos con los filtros aplicados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Product Create / Edit Design Dialog */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-lg rounded-2xl p-6">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-slate-900">
              {editingProduct
                ? "Editar Producto"
                : "Agregar Nuevo Producto"}
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Vista previa de formulario de administración (solo diseño UI).
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-2 text-xs">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="font-semibold text-slate-700">
                  Nombre del Producto
                </label>
                <Input
                  defaultValue={editingProduct?.name ?? ""}
                  placeholder="Ej: Monitor OLED 27&quot; 240Hz Pro"
                  className="h-9"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700">Marca</label>
                <Input
                  defaultValue={editingProduct?.brand ?? ""}
                  placeholder="Ej: Vortex Display"
                  className="h-9"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700">
                  Categoría
                </label>
                <select
                  defaultValue={editingProduct?.category ?? "monitores"}
                  className="h-9 w-full rounded-lg border border-input bg-white px-2.5 text-xs outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
                >
                  {CATEGORY_TABS.filter((c) => c.slug !== "all").map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700">
                  Precio Actual (USD)
                </label>
                <Input
                  type="number"
                  defaultValue={editingProduct?.price ?? 299.99}
                  className="h-9 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700">
                  Stock Disponible
                </label>
                <Input
                  type="number"
                  defaultValue={editingProduct?.stock ?? 15}
                  className="h-9 font-mono"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700">
                Descripción corta
              </label>
              <textarea
                rows={3}
                defaultValue={editingProduct?.shortDesc ?? ""}
                placeholder="Especificaciones clave del producto..."
                className="w-full rounded-lg border border-input bg-white p-2.5 text-xs outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
              />
            </div>

            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 ring-1 ring-slate-200/70">
              <div>
                <p className="font-semibold text-slate-800">
                  Destacar en Ofertas Flash
                </p>
                <p className="text-[11px] text-slate-500">
                  Muestra el badge rojo y descuento en portada
                </p>
              </div>
              <input
                type="checkbox"
                defaultChecked={editingProduct?.isFlashSale ?? false}
                className="size-4 accent-[#08332e]"
              />
            </div>
          </div>

          <DialogFooter className="mt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setModalOpen(false)}
              className="rounded-full cursor-pointer"
            >
              Cancelar
            </Button>
            <Button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-full bg-[#08332e] text-white hover:bg-[#05221f] cursor-pointer"
            >
              {editingProduct ? "Guardar Cambios" : "Crear Producto"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
