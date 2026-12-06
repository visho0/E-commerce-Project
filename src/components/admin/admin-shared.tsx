import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { PaymentStatus, UserRole, UserStatus } from "@/data/mock-admin";

export function formatUSD(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function AdminKpiCard({
  label,
  value,
  delta,
  positive = true,
  sublabel,
  icon: Icon,
}: {
  label: string;
  value: string;
  delta: string;
  positive?: boolean;
  sublabel: string;
  icon: LucideIcon;
}) {
  return (
    <Card className="border-slate-200/80 bg-white shadow-2xs ring-1 ring-slate-200/70">
      <CardContent className="flex items-start justify-between gap-3 pt-1">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <p className="mt-1.5 font-mono text-2xl font-extrabold tracking-tight text-slate-900">
            {value}
          </p>
          <div className="mt-2 flex items-center gap-1.5 text-xs">
            <span
              className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-semibold ${
                positive
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-rose-50 text-rose-700"
              }`}
            >
              {positive ? (
                <ArrowUpRight className="size-3" />
              ) : (
                <ArrowDownRight className="size-3" />
              )}
              {delta}
            </span>
            <span className="truncate text-slate-400">{sublabel}</span>
          </div>
        </div>
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f7f5] text-[#08332e]">
          <Icon className="size-5" />
        </div>
      </CardContent>
    </Card>
  );
}

const PAYMENT_STATUS_STYLES: Record<PaymentStatus, string> = {
  Completado: "bg-emerald-50 text-emerald-700 ring-emerald-200/80",
  Pendiente: "bg-amber-50 text-amber-700 ring-amber-200/80",
  Fallido: "bg-rose-50 text-rose-700 ring-rose-200/80",
  Reembolsado: "bg-slate-100 text-slate-600 ring-slate-200",
};

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${PAYMENT_STATUS_STYLES[status]}`}
    >
      <span
        className={`size-1.5 rounded-full ${
          status === "Completado"
            ? "bg-emerald-500"
            : status === "Pendiente"
              ? "bg-amber-500"
              : status === "Fallido"
                ? "bg-rose-500"
                : "bg-slate-400"
        }`}
      />
      {status}
    </span>
  );
}

const USER_ROLE_STYLES: Record<UserRole, string> = {
  Administrador: "bg-[#08332e] text-[#2dd4bf] ring-[#08332e]",
  "Cliente VIP": "bg-amber-50 text-amber-800 ring-amber-200",
  Cliente: "bg-slate-100 text-slate-700 ring-slate-200",
};

export function UserRoleBadge({ role }: { role: UserRole }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${USER_ROLE_STYLES[role]}`}
    >
      {role}
    </span>
  );
}

const USER_STATUS_STYLES: Record<UserStatus, string> = {
  Activo: "bg-emerald-50 text-emerald-700 ring-emerald-200/80",
  Inactivo: "bg-slate-100 text-slate-600 ring-slate-200",
  Suspendido: "bg-rose-50 text-rose-700 ring-rose-200/80",
};

export function UserStatusBadge({ status }: { status: UserStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${USER_STATUS_STYLES[status]}`}
    >
      <span
        className={`size-1.5 rounded-full ${
          status === "Activo"
            ? "bg-emerald-500"
            : status === "Inactivo"
              ? "bg-slate-400"
              : "bg-rose-500"
        }`}
      />
      {status}
    </span>
  );
}
