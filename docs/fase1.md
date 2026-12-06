# Fase 1: Desarrollo de UI y Experiencia Visual

## 1. Resumen Ejecutivo

En este documento se describe el trabajo realizado hasta la fecha en la **Fase 1: Desarrollo de UI y Experiencia Visual** para la plataforma de comercio electrónico **TechVive** (`techvive-app`), orientada a la venta de computación, PCs gamer, monitores, periféricos y componentes de alto rendimiento.

El objetivo de esta fase ha sido construir una interfaz moderna, responsiva y visualmente coherente utilizando **Next.js 16.5.0** (App Router), **React 19.3.1**, **Tailwind CSS 4** y componentes base de **shadcn/ui** (`@base-ui/react`) junto con iconografía de **Lucide React**.

---

## 2. Stack Tecnológico y Configuración Base

- **Framework:** Next.js `16.5.0` con App Router (`src/app/`).
- **Librería UI:** React `19.3.1` y TypeScript `^5`.
- **Estilos:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), `tw-animate-css` y `class-variance-authority`.
- **Componentes Primitivos:** `shadcn` (`^4.24.1`) sobre `@base-ui/react` (`^1.9.0`).
- **Iconografía:** `lucide-react` (`^1.88.0`).
- **Tipografía:**
  - Principal / Títulos: `Plus Jakarta Sans` (`--font-plus-jakarta`).
  - Monoespaciada: `Geist Mono` (`--font-geist-mono`).

---

## 3. Sistema de Diseño e Identidad Visual

En `src/app/globals.css` y `src/app/layout.tsx` se definió la identidad visual de la tienda con soporte de variables CSS y tokens de marca en `@theme inline`:

- **Paleta de Marca:**
  - `brand-dark`: `#08332e` (color primario).
  - `brand-darker`: `#05221f`.
  - `brand-teal`: `#14b8a6`.
  - `brand-mint`: `#2dd4bf`.
  - `brand-surface`: `#f5f6f7`.
- **Base neutra:** Fondo claro (`#ffffff`) con texto principal en `#0f172a` (`slate-900`) y soporte configurado para variantes oscuras (`.dark`).
- **Idioma y Metadatos:** Aplicación configurada en español (`lang="es"`) con metadatos SEO iniciales en `src/app/layout.tsx`.

---

## 4. Arquitectura de Componentes Implementados

### 4.1. Layout Global (`src/components/layout/`)
Componentes persistentes integrados en `src/app/layout.tsx` que envuelven toda la experiencia de navegación:
- **`TopAnnouncementBar`** (`top-announcement-bar.tsx`): Barra superior de anuncios promocionales.
- **`Navbar`** (`navbar.tsx`): Barra de navegación principal con acceso a categorías, búsqueda y disparador del carrito.
- **`Footer`** (`footer.tsx`): Pie de página institucional y de navegación.
- **`CartDrawer`** (`cart-drawer.tsx`): Panel lateral deslizable (drawer) para visualizar, modificar cantidades y gestionar productos agregados al carrito.

### 4.2. Página Principal y Storefront (`src/components/home/`)
Secciones visuales orientadas a la conversión y exploración del catálogo:
- **`StorefrontClient`** (`storefront-client.tsx`): Orquestador del lado del cliente para la vista principal.
- **`HeroCarousel`** (`hero-carousel.tsx`): Carrusel principal destacado para campañas y productos estrella.
- **`CategoryStrip`** (`category-strip.tsx`): Tira de acceso rápido por categorías de hardware y periféricos.
- **`FlashSaleSection`** (`flash-sale-section.tsx`): Sección de ofertas relámpago con enfoque promocional.
- **`PromoBanners`** (`promo-banners.tsx`): Banners promocionales secundarios.
- **`CatalogSection`** (`catalog-section.tsx`): Grilla principal de productos con filtrado/exploración.

### 4.3. Componentes de Producto (`src/components/products/`)
- **`ProductCard`** (`product-card.tsx`): Tarjeta de producto reutilizable para listados y secciones destacadas.
- **`ProductQuickView`** (`product-quick-view.tsx`): Modal de vista rápida para inspeccionar detalles del producto sin abandonar el catálogo.

### 4.4. Primitivos UI (`src/components/ui/`)
Biblioteca de componentes base estilizados con Tailwind y `shadcn`:
- `badge.tsx`, `button.tsx`, `card.tsx`, `dialog.tsx`, `dropdown-menu.tsx`, `input.tsx`, `separator.tsx`, `sheet.tsx`, `tabs.tsx`.

---

## 5. Estado y Datos de Prueba (Mocking)

Para validar la experiencia visual y los flujos de interacción antes de la integración con backend:
- **Contexto de Carrito (`src/context/cart-context.tsx`):** Proveedor global (`CartProvider`) que gestiona el estado del carrito de compras en toda la aplicación.
- **Datos Mock (`src/data/mock-products.ts`):** Catálogo simulado de productos (PCs armadas, monitores, mouse, teclados, laptops y componentes) para poblar tarjetas, carruseles y vistas rápidas.
- **Utilidades (`src/lib/utils.ts`):** Funciones auxiliares para composición de clases y utilidades de UI.

---

## 6. Estado Actual de la Fase 1 (05/12/2026)

- [x] Configuración inicial del proyecto Next.js + Tailwind CSS v4 + shadcn/ui.
- [x] Definición de tokens de diseño, tipografía y paleta de marca TechVive.
- [x] Implementación del layout global (`TopAnnouncementBar`, `Navbar`, `Footer`, `CartDrawer`).
- [x] Construcción de secciones de portada (`HeroCarousel`, `CategoryStrip`, `FlashSaleSection`, `PromoBanners`, `CatalogSection`).
- [x] Implementación de tarjetas de producto y vista rápida (`ProductCard`, `ProductQuickView`).
- [x] Gestión de estado local del carrito (`CartProvider`) y datos mock (`mock-products.ts`).
