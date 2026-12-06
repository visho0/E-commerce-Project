"use client";

import Image from "next/image";
import {
  AlertTriangle,
  ArrowRight,
  CreditCard,
  DollarSign,
  Package,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/data/mock-products";
import {
  ADMIN_PAYMENTS,
  ADMIN_USERS,
  REVENUE_SERIES,
} from "@/data/mock-admin";
import {
  AdminKpiCard,
  PaymentStatusBadge,
  UserRoleBadge,
  formatUSD,
  getInitials,
} from "./admin-shared";

export type AdminSection = "overview" | "products" | "payments" | "users";

interface AdminOverviewProps {
  onNavigate: (section: AdminSection) => void;
}

const PAYMENT_DISTRIBUTION = [
  { label: "Tarjeta Crédito / Débito", percent: 58, color: "bg-[#08332e]" },
  { label: "PayPal / Wallet", percent: 24, color: "bg-[#14b8a6]" },
  { label: "Transferencia Bancaria", percent: 18, color: "bg-[#2dd4bf]" },
];

export function AdminOverview({ onNavigate }: AdminOverviewProps) {
  const maxRevenue = Math.max(...REVENUE_SERIES.map((p) => p.revenue));
  const lowStockProducts = PRODUCTS.filter((p) => p.stock < 12);
  const approvedVolume = ADMIN_PAYMENTS.filter(
    (p) => p.status === "Completado"
  ).reduce((acc, p) => acc + p.amount, 0);

  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminKpiCard
          label="Ingresos del Mes"
          value="$39,280"
          delta="+18.4%"
          sublabel="vs. mes anterior"
          icon={DollarSign}
        />
        <AdminKpiCard
          label="Pagos Aprobados"
          value={formatUSD(approvedVolume)}
          delta="96.2%"
          sublabel="tasa de éxito"
          icon={CreditCard}
        />
        <AdminKpiCard
          label="Productos en Catálogo"
          value={`${PRODUCTS.length} SKUs`}
          delta={`${lowStockProducts.length} bajos`}
          positive={false}
          sublabel="stock menor a 12"
          icon={Package}
        />
        <AdminKpiCard
          label="Usuarios Registrados"
          value={`${ADMIN_USERS.length}`}
          delta="+12.1%"
          sublabel="3 clientes VIP"
          icon={Users}
        />
      </div>

      {/* Middle Analytics Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Revenue Bar Chart (pure CSS/Tailwind) */}
        <Card className="lg:col-span-2 border-slate-200/80 shadow-2xs ring-1 ring-slate-200/70">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <CardTitle className="flex items-center gap-2 text-base font-bold text-slate-900">
                <TrendingUp className="size-4 text-[#14b8a6]" />
                <span>Resumen de Ingresos & Pedidos</span>
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Evolución mensual de ventas brutas (Jun – Dic 2026)
              </CardDescription>
            </div>
            <span className="rounded-full bg-[#e6f7f5] px-3 py-1 font-mono text-xs font-bold text-[#08332e]">
              Total: $204,590
            </span>
          </CardHeader>
          <CardContent className="pt-5">
            <div className="grid h-56 grid-cols-7 items-end gap-3 sm:gap-5">
              {REVENUE_SERIES.map((point, idx) => {
                const heightPct = Math.round((point.revenue / maxRevenue) * 100);
                const isPeak = point.revenue === maxRevenue;
                return (
                  <div
                    key={point.label}
                    className="group flex h-full flex-col items-center justify-end gap-2"
                  >
                    <span className="font-mono text-[10px] font-semibold text-slate-500 opacity-0 transition-opacity group-hover:opacity-100">
                      ${(point.revenue / 1000).toFixed(1)}k
                    </span>
                    <div className="relative flex w-full max-w-[44px] flex-1 items-end rounded-t-xl bg-slate-100/75 p-1">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`w-full rounded-lg transition-all duration-300 ${
                          isPeak
                            ? "bg-gradient-to-t from-[#08332e] to-[#14b8a6] shadow-sm"
                            : idx === REVENUE_SERIES.length - 1
                              ? "bg-[#08332e] group-hover:bg-[#14b8a6]"
                              : "bg-[#14b8a6]/75 group-hover:bg-[#08332e]"
                        }`}
                      />
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-semibold text-slate-700">
                        {point.label}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {point.orders} ped.
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Right Column: Payment Methods + Low Stock */}
        <div className="flex flex-col gap-6">
          <Card className="border-slate-200/80 shadow-2xs ring-1 ring-slate-200/70">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold text-slate-900">
                Métodos de Pago
              </CardTitle>
              <CardDescription className="text-xs">
                Distribución del volumen procesado
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3.5">
              {PAYMENT_DISTRIBUTION.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700">
                      {item.label}
                    </span>
                    <span className="font-mono font-bold text-slate-900">
                      {item.percent}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="flex-1 border-slate-200/80 shadow-2xs ring-1 ring-slate-200/70">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <AlertTriangle className="size-4 text-amber-500" />
                <span>Stock Bajo</span>
              </CardTitle>
              <Button
                variant="ghost"
                size="xs"
                onClick={() => onNavigate("products")}
                className="text-xs font-semibold text-[#08332e] cursor-pointer"
              >
                Gestionar
              </Button>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {lowStockProducts.slice(0, 3).map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-2.5 rounded-xl bg-slate-50 p-2"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="relative size-9 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-slate-200/70">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-800">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {product.categoryLabel}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-800">
                    {product.stock} uds
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Quick Management Previews */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Recent Payments */}
        <Card className="border-slate-200/80 shadow-2xs ring-1 ring-slate-200/70">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <CardTitle className="text-sm font-bold text-slate-900">
                Últimos Pagos
              </CardTitle>
              <CardDescription className="text-xs">
                Transacciones recientes en pasarela
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="xs"
              onClick={() => onNavigate("payments")}
              className="gap-1 rounded-full text-xs cursor-pointer"
            >
              <span>Ver todos</span>
              <ArrowRight className="size-3" />
            </Button>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100 px-4">
            {ADMIN_PAYMENTS.slice(0, 4).map((payment) => (
              <div
                key={payment.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-900">
                      {payment.id}
                    </span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="truncate text-xs font-medium text-slate-700">
                      {payment.customerName}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-400">
                    {payment.methodDetail} · {payment.date}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <PaymentStatusBadge status={payment.status} />
                  <span className="w-20 text-right font-mono text-xs font-bold text-slate-900">
                    {formatUSD(payment.amount)}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Users */}
        <Card className="border-slate-200/80 shadow-2xs ring-1 ring-slate-200/70">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <CardTitle className="text-sm font-bold text-slate-900">
                Actividad de Usuarios
              </CardTitle>
              <CardDescription className="text-xs">
                Cuentas recientes y roles asignados
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="xs"
              onClick={() => onNavigate("users")}
              className="gap-1 rounded-full text-xs cursor-pointer"
            >
              <span>Administrar</span>
              <ArrowRight className="size-3" />
            </Button>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100 px-4">
            {ADMIN_USERS.slice(0, 4).map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${user.avatarBg}`}
                  >
                    {getInitials(user.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-900">
                      {user.name}
                    </p>
                    <p className="truncate text-[11px] text-slate-500">
                      {user.email}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <UserRoleBadge role={user.role} />
                  <span className="hidden sm:inline text-[11px] text-slate-400">
                    {user.lastActive}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
