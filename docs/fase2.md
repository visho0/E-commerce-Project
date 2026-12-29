# Fase 2: Base de Datos y Backend con Prisma 8 + PostgreSQL (Sin Docker)

## 1. Resumen Ejecutivo

En este documento se detallan las acciones realizadas durante la **Fase 2: Base de Datos y Backend con Prisma + PostgreSQL** para la plataforma de comercio electrónico **TechVive** (`techvive-app`), siguiendo el roadmap definido en `implementation_plan.md` y el modelo relacional de `docs/modelo-de-datos.md`, **sin utilizar Docker**.

El trabajo abarcó la configuración de un servidor PostgreSQL local persistente basado en `@prisma/dev` (`PGlite`), la inicialización y verificación del contrato Prisma 8 (`src/prisma/contract.prisma`), la creación de un script de poblamiento inicial (`seed.ts`), la implementación de la capa de consultas tipadas (`db.orm.public.*`), los endpoints REST en Next.js App Router (`/api/*`) y la conexión de las vistas públicas del storefront (`/`, `/productos`, `/productos/[slug]`, `/categorias/[slug]`) a PostgreSQL con soporte para **Next.js 16.5.0** y **Cache Components**.

---

## 2. Base de Datos PostgreSQL Local sin Docker

Para prescindir de Docker y evitar instalaciones manuales del motor PostgreSQL en el sistema operativo, se utilizó `@prisma/dev` (instalado en el proyecto):

- **Servidor local (`src/prisma/dev-db.mjs`):** Levanta un servidor PostgreSQL 17.5 local mediante `startPrismaDevServer` en el puerto `51214` con `persistenceMode: "stateful"` (nombre `"techvive"`), manteniendo los datos persistidos entre reinicios y manejando `SIGINT`/`SIGTERM` para un cierre limpio.
- **Variables de entorno (`.env` y `.env.example`):** Se configuró `DATABASE_URL="postgresql://postgres:postgres@localhost:51214/template1?sslmode=disable"`.
- **Singleton del cliente Prisma 8 (`src/prisma/db.ts`):**
  - Se importó `temporal-polyfill/global` para soportar campos `temporal.UpdatedAt`.
  - Se almacenó la instancia de `db` en `globalThis.__techviveDb` fuera de producción para evitar múltiples `pg.Pool` durante recargas HMR en `next dev`.
- **Scripts en `package.json`:**
  - `npm run db:start` — inicia `node src/prisma/dev-db.mjs`
  - `npm run db:init` — ejecuta `prisma db init`
  - `npm run db:verify` — ejecuta `prisma db verify`
  - `npm run db:seed` — ejecuta `node --experimental-strip-types src/prisma/seed.ts` (se habilitó `"allowImportingTsExtensions": true` en `tsconfig.json` para ejecución directa con Node 22).
- **Documentación de arranque:** Se actualizó `docs/como-iniciar.md` reemplazando las instrucciones de Docker por el flujo sin Docker (`npm run db:start`, `db:init`, `db:verify`, `db:seed`).

---

## 3. Inicialización de Esquema y Poblamiento (`src/prisma/seed.ts`)

1. **Inicialización y verificación del contrato:**
   - `npx prisma db init` aplicó las **92 operaciones** del contrato `src/prisma/contract.json` (tablas, restricciones únicas, índices y llaves foráneas) y firmó la base de datos con el hash `2ca731743ad869ac29e3775c686740162c203e8a535dfc056a636d5be218caf3`.
   - `npm run db:verify` confirmó coincidencia exacta entre la firma del contrato y el esquema vivo en PostgreSQL.
2. **Script de Seed idempotente (`src/prisma/seed.ts`):**
   - **Catálogo:** 7 categorías (`pc-gamer`, `monitores`, `mouse`, `teclados`, `laptops`, `audifonos`, `componentes`), 7 marcas (`Vortex Display`, `Kinetix Gear`, `Pulse Labs`, `TechVive Custom`, `Aether Silicon`, `SonicCore`, `TechVive Studio`) y 10 productos con `ProductImage` y `ProductSpec`.
   - **Promociones y Storefront:** 1 promoción activa `FLASH_SALE` (`TechVive Flash Sale`) con 5 `PromotionItem` asociados y fecha real de término (`endsAt`), además de 4 `HeroSlide` vinculados a sus categorías destino.
   - **Usuarios, RBAC, Reseñas y Órdenes de ejemplo:** 3 roles (`admin`, `vip_customer`, `customer`), 6 permisos base, 8 usuarios iniciales, reseñas de producto (`Review`) y 2 órdenes de muestra con sus `OrderItem` y `Payment` (`#TV-4821` / `TXN-9482` y `#TV-4820` / `TXN-9481`).

---

## 4. Capa de Datos y API Route Handlers

### 4.1. Tipos y Consultas Tipadas con Prisma 8
- **`src/types/storefront.ts`:** Define los tipos compartidos del storefront conectado a BD (`Product`, `ProductDetail`, `ProductReviewItem`, `HeroSlide`, `CategoryStripItem`, `BrandOption`, `ProductFilterParams`, `ProductSortOption`).
- **`src/lib/storefront-queries.ts`:** Implementa las consultas contra `db.orm.public.*`:
  - `getHeroSlides()` — slides activos ordenados por `sortOrder` con su categoría destino.
  - `getCategoriesWithCounts()` — categorías activas con conteo dinámico de productos activos mediante `.include('products', (p) => p.where({ isActive: true }).count())`.
  - `getBrandsWithCounts()` — marcas activas con conteo de productos.
  - `getActiveFlashSaleInfo()` — promoción `FLASH_SALE` vigente y `remainingSeconds` calculado en servidor.
  - `getProducts(filters)` — filtrado por categoría (`p.category.some(...)`), marca (`p.brand.some(...)`), rango de precio, stock, ofertas flash, búsqueda textual (`ilike` sobre nombre, SKU, descripción, marca, categoría y `specs`), filtro específico por especificación y ordenamiento (`featured`, `price-asc`, `price-desc`, `discount`, `rating`).
  - `getProductBySlug(slug)` — ficha completa con imágenes, especificaciones técnicas, reseñas con datos de usuario (`Review` -> `User`) y hasta 4 productos relacionados de la misma categoría.
  - `getSpecFacets(categorySlug)` — extracción de facetas de especificaciones técnicas para los filtros laterales.

### 4.2. Endpoints REST (`src/app/api/`)
- **`GET /api/health`** (`src/app/api/health/route.ts`): Verifica conectividad con PostgreSQL y confirma si hay datos sembrados (`{ ok, database, seeded, timestamp }`).
- **`GET /api/products`** (`src/app/api/products/route.ts`): Expone filtrado por `category`, `brand`, `q`, `spec`, `minPrice`, `maxPrice`, `flashOnly`, `inStock` y `sort`.
- **`GET /api/products/[slug]`** (`src/app/api/products/[slug]/route.ts`): Devuelve el detalle completo de un producto por su `slug` o `404` si no existe.
- **`POST /api/newsletter`** (`src/app/api/newsletter/route.ts`): Valida el correo y persiste/reactiva suscripciones en la tabla `newsletter_subscriptions`.

*(Todos los handlers `GET` utilizan `await connection()` de `next/server` para operar dinámicamente por petición bajo `cacheComponents: true`.)*

---

## 5. Conexión del Storefront y Nuevas Rutas Dinámicas

### 5.1. Páginas en App Router (`src/app/(storefront)/`)
- **`/` (`src/app/(storefront)/page.tsx`):** Server Component con `<Suspense>` y `await connection()` que consulta en paralelo slides, categorías, oferta flash y productos desde PostgreSQL y los entrega a `StorefrontClient` (`src/components/home/storefront-client.tsx`).
- **`/productos` (`src/app/(storefront)/productos/page.tsx`):** Catálogo completo con lectura de `searchParams` en servidor (`?q=&categoria=&marca=&spec=&flash=&orden=`) y el componente cliente `CatalogExplorer` (`src/components/products/catalog-explorer.tsx`) para filtrar por categoría, marca, búsqueda, ofertas flash y especificaciones técnicas.
- **`/categorias/[slug]` (`src/app/(storefront)/categorias/[slug]/page.tsx`):** Página dedicada por categoría con facetas de especificaciones y ordenamiento vía PostgreSQL.
- **`/productos/[slug]` (`src/app/(storefront)/productos/[slug]/page.tsx`):** Página de detalle de producto (SSR/PPR) con galería, SKU, stock en tiempo real, selector de cantidad `ProductPurchaseBox` (`src/components/products/product-purchase-box.tsx`), tabla de especificaciones técnicas, reseñas verificadas desde PostgreSQL y productos relacionados.

### 5.2. Actualizaciones en Componentes de UI y Carrito
- **Home (`src/components/home/`):** `HeroCarousel`, `CategoryStrip`, `FlashSaleSection` (con contador regresivo sincronizado al `endsAt` real de la BD), `CatalogSection` y `PromoBanners` migrados de `mock-products.ts` a los datos y tipos de PostgreSQL.
- **Productos (`src/components/products/`):** `ProductCard` y `ProductQuickView` actualizados con enlaces directos a `/productos/[slug]`.
- **Navegación y Footer (`src/components/layout/`):**
  - `TopAnnouncementBar` y `Navbar` (envuelto en `<Suspense>` dentro de `src/app/(storefront)/layout.tsx` por `usePathname()`) soportan navegación entre `/`, `/productos` y `/categorias/[slug]` y búsqueda directa hacia `/productos?q=...`.
  - `Footer` conectado a `POST /api/newsletter` para registrar alertas reales en PostgreSQL.
- **Carrito (`src/context/cart-context.tsx`):** Actualizado a `useSyncExternalStore` con persistencia en `localStorage` (`techvive_cart_v1`) para conservar ítems entre páginas sin errores de hidratación en React 19.

---

## 6. Verificación y Estado Actual

- **Linter (`eslint.config.mjs`):** Se excluyeron los artefactos generados de Prisma (`src/prisma/contract.d.ts` y `migrations/**`) para mantener el linting limpio sobre el código de la aplicación.
- **Comandos ejecutados con éxito (código de salida `0`):**
  - `npx prisma db init` y `npm run db:verify`
  - `npm run db:seed`
  - `npx next typegen` y `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build` (Next.js 16.5.0 con Turbopack, Cache Components y Partial Prefetching)
- **Pruebas HTTP contra `next start` + PostgreSQL local:**
  - `GET /api/health` → `200` (`ok: true`, `seeded: true`)
  - `GET /api/products` → `200` (`10` productos)
  - `GET /api/products?category=monitores&q=240` → `200` (`monitor-curvo-oled-27-240hz`)
  - `GET /api/products/monitor-curvo-oled-27-240hz` → `200` (`2` reseñas, `1` relacionado)
  - `POST /api/newsletter` → `201` (suscripción persistida)
  - `GET /`, `/productos`, `/categorias/monitores`, `/productos/monitor-curvo-oled-27-240hz` → `200`

### Estado de Fase 2
- [x] PostgreSQL local persistente sin Docker (`@prisma/dev`) configurado y documentado.
- [x] Esquema Prisma 8 inicializado, verificado y poblado con `seed.ts`.
- [x] Consultas tipadas (`db.orm.public.*`) y API Route Handlers (`/api/health`, `/api/products`, `/api/products/[slug]`, `/api/newsletter`) operativos.
- [x] Storefront (`/`, `/productos`, `/categorias/[slug]`, `/productos/[slug]`) y newsletter conectados a PostgreSQL.
- [ ] Pendiente para fases siguientes: Autenticación, carrito en BD y checkout transaccional (Fase 3) y conexión completa del panel `/admin` a PostgreSQL (Fase 4).
