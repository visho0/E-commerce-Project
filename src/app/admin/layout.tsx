import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel de Administración — TechVive",
  description:
    "Dashboard administrativo para gestionar productos, pagos y usuarios de TechVive.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
