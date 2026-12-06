"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  FileText,
  Landmark,
  RefreshCcw,
  Search,
  Wallet,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  ADMIN_PAYMENTS,
  type AdminPayment,
  type PaymentMethod,
  type PaymentStatus,
} from "@/data/mock-admin";
import {
  AdminKpiCard,
  PaymentStatusBadge,
  formatUSD,
  getInitials,
} from "./admin-shared";

interface AdminPaymentsViewProps {
  globalSearch: string;
}

const STATUS_TABS: ("Todos" | PaymentStatus)[] = [
  "Todos",
  "Completado",
  "Pendiente",
  "Fallido",
  "Reembolsado",
];

const METHOD_OPTIONS: ("Todos" | PaymentMethod)[] = [
  "Todos",
  "Tarjeta",
  "Transferencia",
  "PayPal",
];

function MethodIcon({ method }: { method: PaymentMethod }) {
  if (method === "Transferencia") {
    return <Landmark className="size-3.5 text-[#08332e]" />;
  }
  if (method === "PayPal") {
    return <Wallet className="size-3.5 text-[#14b8a6]" />;
  }
  return <CreditCard className="size-3.5 text-slate-700" />;
}

export function AdminPaymentsView({ globalSearch }: AdminPaymentsViewProps) {
  const [statusFilter, setStatusFilter] = useState<"Todos" | PaymentStatus>(
    "Todos"
  );
  const [methodFilter, setMethodFilter] = useState<"Todos" | PaymentMethod>(
    "Todos"
  );
  const [localSearch, setLocalSearch] = useState("");
  const [selectedPayment, setSelectedPayment] = useState<AdminPayment | null>(
    null
  );

  const combinedQuery = (localSearch || globalSearch).trim().toLowerCase();

  const filteredPayments = useMemo(() => {
    return ADMIN_PAYMENTS.filter((payment) => {
      if (statusFilter !== "Todos" && payment.status !== statusFilter) {
        return false;
      }
      if (methodFilter !== "Todos" && payment.method !== methodFilter) {
        return false;
      }
      if (!combinedQuery) return true;
      return (
        payment.id.toLowerCase().includes(combinedQuery) ||
        payment.orderNumber.toLowerCase().includes(combinedQuery) ||
        payment.customerName.toLowerCase().includes(combinedQuery) ||
        payment.customerEmail.toLowerCase().includes(combinedQuery)
      );
    });
  }, [statusFilter, methodFilter, combinedQuery]);

  const completedTotal = ADMIN_PAYMENTS.filter(
    (p) => p.status === "Completado"
  ).reduce((s, p) => s + p.amount, 0);
  const pendingTotal = ADMIN_PAYMENTS.filter(
    (p) => p.status === "Pendiente"
  ).reduce((s, p) => s + p.amount, 0);
  const refundedTotal = ADMIN_PAYMENTS.filter(
    (p) => p.status === "Reembolsado"
  ).reduce((s, p) => s + p.amount, 0);

  return (
    <div className="space-y-6">
      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminKpiCard
          label="Volumen Aprobado"
          value={formatUSD(completedTotal)}
          delta="+14.8%"
          sublabel="4 transacciones"
          icon={CheckCircle2}
        />
        <AdminKpiCard
          label="Pendientes de Conciliación"
          value={formatUSD(pendingTotal)}
          delta="2 pagos"
          sublabel="esperando validación"
          icon={Clock}
        />
        <AdminKpiCard
          label="Comisiones Pasarela"
          value="$109.78"
          delta="2.1%"
          sublabel="tasa efectiva promedio"
          icon={CreditCard}
        />
        <AdminKpiCard
          label="Reembolsos Emitidos"
          value={formatUSD(refundedTotal)}
          delta="1 caso"
          positive={false}
          sublabel="últimos 7 días"
          icon={RefreshCcw}
        />
      </div>

      {/* Filters Toolbar */}
      <Card className="border-slate-200/80 shadow-2xs ring-1 ring-slate-200/70">
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Buscar por TXN, #orden o cliente..."
                className="h-9 rounded-full bg-slate-50 pl-9 text-xs"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-xs">
                {METHOD_OPTIONS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMethodFilter(m)}
                    className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                      methodFilter === m
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <Button
                type="button"
                variant="outline"
                className="h-9 rounded-full px-4 text-xs font-semibold cursor-pointer"
              >
                <Download className="size-3.5" />
                <span>Exportar CSV</span>
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3">
            {STATUS_TABS.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  statusFilter === status
                    ? "bg-[#08332e] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payments Table */}
      <Card className="border-slate-200/80 shadow-2xs ring-1 ring-slate-200/70 overflow-hidden py-0">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3.5">Transacción</th>
                <th className="px-4 py-3.5">Cliente</th>
                <th className="px-4 py-3.5">Método</th>
                <th className="px-4 py-3.5">Fecha</th>
                <th className="px-4 py-3.5">Estado</th>
                <th className="px-4 py-3.5 text-right">Monto</th>
                <th className="px-5 py-3.5 text-right">Detalle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredPayments.map((payment) => (
                <tr
                  key={payment.id}
                  className="transition-colors hover:bg-slate-50/70"
                >
                  <td className="px-5 py-3.5">
                    <div className="font-mono font-bold text-slate-900">
                      {payment.id}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-slate-400">
                      Orden {payment.orderNumber}
                    </div>
                  </td>

                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e6f7f5] text-[11px] font-bold text-[#08332e]">
                        {getInitials(payment.customerName)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900">
                          {payment.customerName}
                        </p>
                        <p className="truncate text-[11px] text-slate-500">
                          {payment.customerEmail}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3.5">
                    <div className="inline-flex items-center gap-2 rounded-lg bg-slate-50 px-2.5 py-1 ring-1 ring-slate-200/60">
                      <MethodIcon method={payment.method} />
                      <span className="font-medium text-slate-700">
                        {payment.methodDetail}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-3.5 text-slate-600">
                    <div className="font-medium">{payment.date}</div>
                    <div className="text-[11px] text-slate-400">
                      {payment.time} hrs
                    </div>
                  </td>

                  <td className="px-4 py-3.5">
                    <PaymentStatusBadge status={payment.status} />
                  </td>

                  <td className="px-4 py-3.5 text-right">
                    <div className="font-mono font-bold text-slate-900">
                      {formatUSD(payment.amount)}
                    </div>
                    {payment.fee > 0 && (
                      <div className="font-mono text-[10px] text-slate-400">
                        Fee -{formatUSD(payment.fee)}
                      </div>
                    )}
                  </td>

                  <td className="px-5 py-3.5 text-right">
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => setSelectedPayment(payment)}
                      className="rounded-full text-[11px] font-semibold cursor-pointer"
                    >
                      <FileText className="size-3" />
                      <span>Recibo</span>
                    </Button>
                  </td>
                </tr>
              ))}
              {filteredPayments.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-sm text-slate-500"
                  >
                    No hay transacciones que coincidan con tu búsqueda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Payment Receipt & Actions Sheet */}
      <Sheet
        open={Boolean(selectedPayment)}
        onOpenChange={(open) => {
          if (!open) setSelectedPayment(null);
        }}
      >
        <SheetContent side="right" className="w-full sm:max-w-md p-0">
          {selectedPayment && (
            <div className="flex h-full flex-col">
              <SheetHeader className="border-b border-slate-100 px-6 py-5">
                <div className="flex items-center justify-between pr-8">
                  <SheetTitle className="font-mono text-lg font-extrabold text-slate-900">
                    {selectedPayment.id}
                  </SheetTitle>
                  <PaymentStatusBadge status={selectedPayment.status} />
                </div>
                <SheetDescription className="text-xs text-slate-500">
                  Comprobante de pago · Orden {selectedPayment.orderNumber}
                </SheetDescription>
              </SheetHeader>

              <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 text-xs">
                {/* Total Highlight */}
                <div className="rounded-2xl bg-[#08332e] p-5 text-white">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-teal-200/80">
                    Monto Total Cobrado
                  </p>
                  <p className="mt-1 font-mono text-3xl font-extrabold text-[#2dd4bf]">
                    {formatUSD(selectedPayment.amount)}
                  </p>
                  <p className="mt-2 text-xs text-teal-100/80">
                    {selectedPayment.date} a las {selectedPayment.time} hrs
                  </p>
                </div>

                {/* Breakdown */}
                <div className="space-y-2.5 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200/70">
                  <p className="font-bold text-slate-800">Desglose Financiero</p>
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal productos</span>
                    <span className="font-mono font-medium text-slate-900">
                      {formatUSD(selectedPayment.amount)}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Comisión pasarela</span>
                    <span className="font-mono text-rose-600">
                      -{formatUSD(selectedPayment.fee)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 font-bold text-slate-900">
                    <span>Ingreso Neto</span>
                    <span className="font-mono text-[#08332e]">
                      {formatUSD(selectedPayment.amount - selectedPayment.fee)}
                    </span>
                  </div>
                </div>

                {/* Customer & Order Summary */}
                <div className="space-y-3 rounded-xl border border-slate-200/80 p-4">
                  <p className="font-bold text-slate-800">Cliente & Compra</p>
                  <div className="space-y-1">
                    <p className="font-semibold text-slate-900">
                      {selectedPayment.customerName}
                    </p>
                    <p className="text-slate-500">
                      {selectedPayment.customerEmail}
                    </p>
                  </div>
                  <div className="border-t border-slate-100 pt-2.5">
                    <p className="text-[11px] text-slate-400">Artículos</p>
                    <p className="mt-0.5 font-medium text-slate-700">
                      {selectedPayment.itemsSummary}
                    </p>
                  </div>
                  <div className="border-t border-slate-100 pt-2.5">
                    <p className="text-[11px] text-slate-400">Medio de Pago</p>
                    <p className="mt-0.5 flex items-center gap-1.5 font-medium text-slate-800">
                      <MethodIcon method={selectedPayment.method} />
                      <span>{selectedPayment.methodDetail}</span>
                    </p>
                  </div>
                </div>
              </div>

              <SheetFooter className="border-t border-slate-100 bg-slate-50/70 px-6 py-4">
                <div className="grid w-full grid-cols-2 gap-2.5">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSelectedPayment(null)}
                    className="rounded-full text-xs cursor-pointer"
                  >
                    <XCircle className="size-3.5 text-rose-600" />
                    <span>Reembolsar</span>
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setSelectedPayment(null)}
                    className="rounded-full bg-[#08332e] text-xs text-white hover:bg-[#05221f] cursor-pointer"
                  >
                    <CheckCircle2 className="size-3.5 text-[#2dd4bf]" />
                    <span>Aprobar Pago</span>
                  </Button>
                </div>
              </SheetFooter>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
