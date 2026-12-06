export type PaymentStatus =
  | "Completado"
  | "Pendiente"
  | "Fallido"
  | "Reembolsado";

export type PaymentMethod = "Tarjeta" | "Transferencia" | "PayPal";

export interface AdminPayment {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  method: PaymentMethod;
  methodDetail: string;
  amount: number;
  fee: number;
  status: PaymentStatus;
  date: string;
  time: string;
  itemsSummary: string;
}

export type UserRole = "Administrador" | "Cliente VIP" | "Cliente";
export type UserStatus = "Activo" | "Inactivo" | "Suspendido";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  ordersCount: number;
  totalSpent: number;
  location: string;
  joinedAt: string;
  lastActive: string;
  avatarBg: string;
}

export interface RevenuePoint {
  label: string;
  revenue: number;
  orders: number;
}

export const REVENUE_SERIES: RevenuePoint[] = [
  { label: "Jun", revenue: 18400, orders: 62 },
  { label: "Jul", revenue: 22150, orders: 74 },
  { label: "Ago", revenue: 20890, orders: 68 },
  { label: "Sep", revenue: 27400, orders: 91 },
  { label: "Oct", revenue: 31850, orders: 108 },
  { label: "Nov", revenue: 44620, orders: 146 },
  { label: "Dic", revenue: 39280, orders: 129 },
];

export const ADMIN_PAYMENTS: AdminPayment[] = [
  {
    id: "TXN-9482",
    orderNumber: "#TV-4821",
    customerName: "Mateo Valdivia",
    customerEmail: "mateo.valdivia@gmail.com",
    method: "Tarjeta",
    methodDetail: "Visa •••• 4242",
    amount: 1349.99,
    fee: 39.15,
    status: "Completado",
    date: "05 Dic 2026",
    time: "21:14",
    itemsSummary: "PC Gamer Obsidian Ultra — Ryzen 7 + 32GB DDR5",
  },
  {
    id: "TXN-9481",
    orderNumber: "#TV-4820",
    customerName: "Sofía Mendoza",
    customerEmail: "sofia.mendoza@outlook.com",
    method: "PayPal",
    methodDetail: "PayPal Express",
    amount: 519.98,
    fee: 17.68,
    status: "Completado",
    date: "05 Dic 2026",
    time: "19:42",
    itemsSummary: "Monitor Curvo OLED Pro 27\" + Teclado 75% RGB",
  },
  {
    id: "TXN-9480",
    orderNumber: "#TV-4819",
    customerName: "Lucas Fernández",
    customerEmail: "l.fernandez@techmail.cl",
    method: "Transferencia",
    methodDetail: "Banco Santander •• 819",
    amount: 689.99,
    fee: 0,
    status: "Pendiente",
    date: "05 Dic 2026",
    time: "18:05",
    itemsSummary: "Tarjeta Gráfica Triple-Fan 16GB OC Edition",
  },
  {
    id: "TXN-9479",
    orderNumber: "#TV-4818",
    customerName: "Valentina Rojas",
    customerEmail: "val.rojas@gmail.com",
    method: "Tarjeta",
    methodDetail: "Mastercard •••• 8810",
    amount: 1199.0,
    fee: 34.77,
    status: "Completado",
    date: "04 Dic 2026",
    time: "16:30",
    itemsSummary: "Laptop Gamer & Creator 16\" QHD 165Hz",
  },
  {
    id: "TXN-9478",
    orderNumber: "#TV-4817",
    customerName: "Diego Navarro",
    customerEmail: "dnavarro@studio.io",
    method: "Tarjeta",
    methodDetail: "Visa •••• 1104",
    amount: 183.99,
    fee: 5.34,
    status: "Fallido",
    date: "04 Dic 2026",
    time: "14:18",
    itemsSummary: "Audífonos Wireless + Mouse Esports 54g",
  },
  {
    id: "TXN-9477",
    orderNumber: "#TV-4816",
    customerName: "Camila Paredes",
    customerEmail: "camila.p@icloud.com",
    method: "PayPal",
    methodDetail: "PayPal Express",
    amount: 159.99,
    fee: 5.44,
    status: "Reembolsado",
    date: "03 Dic 2026",
    time: "11:50",
    itemsSummary: "Monitor Esports 24.5\" Fast IPS 180Hz",
  },
  {
    id: "TXN-9476",
    orderNumber: "#TV-4815",
    customerName: "Sebastián Castro",
    customerEmail: "scastro@proton.me",
    method: "Transferencia",
    methodDetail: "Banco de Chile •• 304",
    amount: 899.0,
    fee: 0,
    status: "Completado",
    date: "03 Dic 2026",
    time: "09:22",
    itemsSummary: "PC Gamer Compact Airflow — 16GB + NVMe 1TB",
  },
  {
    id: "TXN-9475",
    orderNumber: "#TV-4814",
    customerName: "Isidora Fuentes",
    customerEmail: "isidora.fuentes@gmail.com",
    method: "Tarjeta",
    methodDetail: "Amex •••• 3001",
    amount: 218.99,
    fee: 7.45,
    status: "Pendiente",
    date: "02 Dic 2026",
    time: "22:07",
    itemsSummary: "Teclado Magnético Rapid Trigger + Teclado 75%",
  },
];

export const ADMIN_USERS: AdminUser[] = [
  {
    id: "USR-101",
    name: "Vicente Morales",
    email: "vicente@techvive.cl",
    role: "Administrador",
    status: "Activo",
    ordersCount: 0,
    totalSpent: 0,
    location: "Santiago, CL",
    joinedAt: "12 Ene 2025",
    lastActive: "Ahora mismo",
    avatarBg: "bg-[#08332e] text-[#2dd4bf]",
  },
  {
    id: "USR-102",
    name: "Mateo Valdivia",
    email: "mateo.valdivia@gmail.com",
    role: "Cliente VIP",
    status: "Activo",
    ordersCount: 12,
    totalSpent: 4820.5,
    location: "Viña del Mar, CL",
    joinedAt: "03 Mar 2025",
    lastActive: "Hace 18 min",
    avatarBg: "bg-teal-100 text-[#08332e]",
  },
  {
    id: "USR-103",
    name: "Sofía Mendoza",
    email: "sofia.mendoza@outlook.com",
    role: "Cliente VIP",
    status: "Activo",
    ordersCount: 8,
    totalSpent: 2640.0,
    location: "Concepción, CL",
    joinedAt: "19 Abr 2025",
    lastActive: "Hace 2 horas",
    avatarBg: "bg-emerald-100 text-emerald-900",
  },
  {
    id: "USR-104",
    name: "Lucas Fernández",
    email: "l.fernandez@techmail.cl",
    role: "Cliente",
    status: "Activo",
    ordersCount: 3,
    totalSpent: 945.99,
    location: "Santiago, CL",
    joinedAt: "25 Jul 2025",
    lastActive: "Hace 4 horas",
    avatarBg: "bg-sky-100 text-sky-900",
  },
  {
    id: "USR-105",
    name: "Valentina Rojas",
    email: "val.rojas@gmail.com",
    role: "Cliente VIP",
    status: "Activo",
    ordersCount: 6,
    totalSpent: 3190.4,
    location: "Antofagasta, CL",
    joinedAt: "10 Ago 2025",
    lastActive: "Ayer",
    avatarBg: "bg-amber-100 text-amber-900",
  },
  {
    id: "USR-106",
    name: "Diego Navarro",
    email: "dnavarro@studio.io",
    role: "Cliente",
    status: "Suspendido",
    ordersCount: 2,
    totalSpent: 310.0,
    location: "Temuco, CL",
    joinedAt: "02 Oct 2025",
    lastActive: "Hace 5 días",
    avatarBg: "bg-rose-100 text-rose-900",
  },
  {
    id: "USR-107",
    name: "Andrea Silva",
    email: "andrea@techvive.cl",
    role: "Administrador",
    status: "Activo",
    ordersCount: 0,
    totalSpent: 0,
    location: "Santiago, CL",
    joinedAt: "15 Feb 2025",
    lastActive: "Hace 1 hora",
    avatarBg: "bg-[#08332e] text-white",
  },
  {
    id: "USR-108",
    name: "Camila Paredes",
    email: "camila.p@icloud.com",
    role: "Cliente",
    status: "Inactivo",
    ordersCount: 1,
    totalSpent: 159.99,
    location: "Valdivia, CL",
    joinedAt: "14 Nov 2025",
    lastActive: "Hace 12 días",
    avatarBg: "bg-slate-200 text-slate-800",
  },
];
