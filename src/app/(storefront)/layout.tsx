import { Suspense } from "react";
import { CartProvider } from "@/context/cart-context";
import { TopAnnouncementBar } from "@/components/layout/top-announcement-bar";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/layout/cart-drawer";

function NavbarFallback() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6" />
    </header>
  );
}

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <TopAnnouncementBar />
      <Suspense fallback={<NavbarFallback />}>
        <Navbar />
      </Suspense>
      {children}
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
