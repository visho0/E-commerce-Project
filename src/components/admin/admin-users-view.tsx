"use client";

import { useMemo, useState } from "react";
import {
  Crown,
  Mail,
  MapPin,
  Search,
  ShieldCheck,
  ShoppingBag,
  UserCheck,
  UserPlus,
  Users,
  UserX,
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
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  ADMIN_USERS,
  type AdminUser,
  type UserRole,
  type UserStatus,
} from "@/data/mock-admin";
import {
  AdminKpiCard,
  UserRoleBadge,
  UserStatusBadge,
  formatUSD,
  getInitials,
} from "./admin-shared";

interface AdminUsersViewProps {
  globalSearch: string;
}

const ROLE_TABS: ("Todos" | UserRole)[] = [
  "Todos",
  "Administrador",
  "Cliente VIP",
  "Cliente",
];

const STATUS_FILTERS: ("Todos" | UserStatus)[] = [
  "Todos",
  "Activo",
  "Inactivo",
  "Suspendido",
];

export function AdminUsersView({ globalSearch }: AdminUsersViewProps) {
  const [roleFilter, setRoleFilter] = useState<"Todos" | UserRole>("Todos");
  const [statusFilter, setStatusFilter] = useState<"Todos" | UserStatus>(
    "Todos"
  );
  const [localSearch, setLocalSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [inviteOpen, setInviteOpen] = useState(false);

  const combinedQuery = (localSearch || globalSearch).trim().toLowerCase();

  const filteredUsers = useMemo(() => {
    return ADMIN_USERS.filter((user) => {
      if (roleFilter !== "Todos" && user.role !== roleFilter) return false;
      if (statusFilter !== "Todos" && user.status !== statusFilter)
        return false;
      if (!combinedQuery) return true;
      return (
        user.name.toLowerCase().includes(combinedQuery) ||
        user.email.toLowerCase().includes(combinedQuery) ||
        user.id.toLowerCase().includes(combinedQuery) ||
        user.location.toLowerCase().includes(combinedQuery)
      );
    });
  }, [roleFilter, statusFilter, combinedQuery]);

  const vipCount = ADMIN_USERS.filter((u) => u.role === "Cliente VIP").length;
  const activeCount = ADMIN_USERS.filter((u) => u.status === "Activo").length;
  const suspendedCount = ADMIN_USERS.filter(
    (u) => u.status === "Suspendido"
  ).length;

  return (
    <div className="space-y-6">
      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminKpiCard
          label="Total de Usuarios"
          value={`${ADMIN_USERS.length}`}
          delta="+12.1%"
          sublabel="cuentas registradas"
          icon={Users}
        />
        <AdminKpiCard
          label="Cuentas Activas"
          value={`${activeCount}`}
          delta="75%"
          sublabel="con actividad reciente"
          icon={UserCheck}
        />
        <AdminKpiCard
          label="Clientes VIP"
          value={`${vipCount}`}
          delta="$10.6k"
          sublabel="en compras acumuladas"
          icon={Crown}
        />
        <AdminKpiCard
          label="Suspendidos"
          value={`${suspendedCount}`}
          delta="Revisión"
          positive={false}
          sublabel="alerta de seguridad"
          icon={UserX}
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
                placeholder="Buscar por nombre, correo o ciudad..."
                className="h-9 rounded-full bg-slate-50 pl-9 text-xs"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-xs">
                {STATUS_FILTERS.map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                      statusFilter === status
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <Button
                type="button"
                onClick={() => setInviteOpen(true)}
                className="h-9 rounded-full bg-[#08332e] px-4 text-xs font-semibold text-white hover:bg-[#05221f] cursor-pointer"
              >
                <UserPlus className="size-3.5" />
                <span>Nuevo Usuario</span>
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3">
            {ROLE_TABS.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setRoleFilter(role)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  roleFilter === role
                    ? "bg-[#08332e] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Users Data Table */}
      <Card className="border-slate-200/80 shadow-2xs ring-1 ring-slate-200/70 overflow-hidden py-0">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3.5">Usuario</th>
                <th className="px-4 py-3.5">Rol</th>
                <th className="px-4 py-3.5">Pedidos</th>
                <th className="px-4 py-3.5">Total Gastado</th>
                <th className="px-4 py-3.5">Último Acceso</th>
                <th className="px-4 py-3.5">Estado</th>
                <th className="px-5 py-3.5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="transition-colors hover:bg-slate-50/70"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${user.avatarBg}`}
                      >
                        {getInitials(user.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900">
                          {user.name}
                        </p>
                        <p className="truncate text-[11px] text-slate-500">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3.5">
                    <UserRoleBadge role={user.role} />
                  </td>

                  <td className="px-4 py-3.5 font-mono font-semibold text-slate-700">
                    {user.ordersCount}
                  </td>

                  <td className="px-4 py-3.5 font-mono font-bold text-slate-900">
                    {formatUSD(user.totalSpent)}
                  </td>

                  <td className="px-4 py-3.5">
                    <div className="font-medium text-slate-700">
                      {user.lastActive}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {user.location}
                    </div>
                  </td>

                  <td className="px-4 py-3.5">
                    <UserStatusBadge status={user.status} />
                  </td>

                  <td className="px-5 py-3.5 text-right">
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => setSelectedUser(user)}
                      className="rounded-full text-[11px] font-semibold cursor-pointer"
                    >
                      Gestionar
                    </Button>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-sm text-slate-500"
                  >
                    No se encontraron usuarios con los criterios ingresados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* User Detail & Permissions Sheet */}
      <Sheet
        open={Boolean(selectedUser)}
        onOpenChange={(open) => {
          if (!open) setSelectedUser(null);
        }}
      >
        <SheetContent side="right" className="w-full sm:max-w-md p-0">
          {selectedUser && (
            <div className="flex h-full flex-col">
              <SheetHeader className="border-b border-slate-100 px-6 py-5">
                <div className="flex items-center gap-3 pr-8">
                  <div
                    className={`flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${selectedUser.avatarBg}`}
                  >
                    {getInitials(selectedUser.name)}
                  </div>
                  <div className="min-w-0">
                    <SheetTitle className="truncate text-base font-bold text-slate-900">
                      {selectedUser.name}
                    </SheetTitle>
                    <SheetDescription className="truncate text-xs text-slate-500">
                      {selectedUser.id} · {selectedUser.email}
                    </SheetDescription>
                  </div>
                </div>
              </SheetHeader>

              <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-slate-50 p-3.5 ring-1 ring-slate-200/70">
                    <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                      <ShoppingBag className="size-3.5 text-[#14b8a6]" />
                      <span>Pedidos Totales</span>
                    </p>
                    <p className="mt-1 font-mono text-xl font-extrabold text-slate-900">
                      {selectedUser.ordersCount}
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5 ring-1 ring-slate-200/70">
                    <p className="text-[11px] text-slate-500">
                      Facturación Total
                    </p>
                    <p className="mt-1 font-mono text-xl font-extrabold text-[#08332e]">
                      {formatUSD(selectedUser.totalSpent)}
                    </p>
                  </div>
                </div>

                {/* Role & Status Controls (UI Preview) */}
                <div className="space-y-4 rounded-xl border border-slate-200/80 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800">
                      Permisos y Estado
                    </span>
                    <UserStatusBadge status={selectedUser.status} />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-semibold text-slate-700">
                      Rol de Cuenta
                    </label>
                    <select
                      defaultValue={selectedUser.role}
                      className="h-9 w-full rounded-lg border border-input bg-white px-2.5 text-xs outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
                    >
                      <option value="Administrador">Administrador</option>
                      <option value="Cliente VIP">Cliente VIP</option>
                      <option value="Cliente">Cliente</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-semibold text-slate-700">
                      Estado de Acceso
                    </label>
                    <select
                      defaultValue={selectedUser.status}
                      className="h-9 w-full rounded-lg border border-input bg-white px-2.5 text-xs outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
                    >
                      <option value="Activo">Activo</option>
                      <option value="Inactivo">Inactivo</option>
                      <option value="Suspendido">Suspendido</option>
                    </select>
                  </div>
                </div>

                {/* Metadata */}
                <div className="space-y-2.5 rounded-xl bg-slate-50 p-4 text-slate-600 ring-1 ring-slate-200/70">
                  <div className="flex items-center gap-2">
                    <Mail className="size-3.5 text-slate-400" />
                    <span>{selectedUser.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="size-3.5 text-slate-400" />
                    <span>{selectedUser.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="size-3.5 text-slate-400" />
                    <span>Miembro desde {selectedUser.joinedAt}</span>
                  </div>
                </div>
              </div>

              <SheetFooter className="border-t border-slate-100 bg-slate-50/70 px-6 py-4">
                <div className="grid w-full grid-cols-2 gap-2.5">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSelectedUser(null)}
                    className="rounded-full text-xs cursor-pointer"
                  >
                    Cerrar
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setSelectedUser(null)}
                    className="rounded-full bg-[#08332e] text-xs text-white hover:bg-[#05221f] cursor-pointer"
                  >
                    Guardar Cambios
                  </Button>
                </div>
              </SheetFooter>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Invite User Modal */}
      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl p-6">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-slate-900">
              Invitar Nuevo Usuario
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Crea un acceso de administrador o cliente VIP (solo diseño UI).
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3.5 py-2 text-xs">
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700">
                Nombre Completo
              </label>
              <Input placeholder="Ej: Camila Torres" className="h-9" />
            </div>
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700">
                Correo Electrónico
              </label>
              <Input
                type="email"
                placeholder="camila@techvive.cl"
                className="h-9"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700">Rol</label>
                <select
                  defaultValue="Cliente"
                  className="h-9 w-full rounded-lg border border-input bg-white px-2.5 text-xs outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
                >
                  <option value="Administrador">Administrador</option>
                  <option value="Cliente VIP">Cliente VIP</option>
                  <option value="Cliente">Cliente</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700">Ciudad</label>
                <Input placeholder="Santiago, CL" className="h-9" />
              </div>
            </div>
          </div>

          <DialogFooter className="mt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setInviteOpen(false)}
              className="rounded-full cursor-pointer"
            >
              Cancelar
            </Button>
            <Button
              type="button"
              onClick={() => setInviteOpen(false)}
              className="rounded-full bg-[#08332e] text-white hover:bg-[#05221f] cursor-pointer"
            >
              Enviar Invitación
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
