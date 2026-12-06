# Modelo de Datos — TechVive (`techvive-app`)

Este documento define el modelo de datos conceptual y lógico para **TechVive**, actualizado con los requerimientos funcionales definidos para el sistema:

- **Registro:** Auto-registro de usuarios + creación de cuentas desde el panel Admin.
- **Autenticación:** Tradicional con email y contraseña.
- **Inventario:** Simple (cantidad disponible `stock` directamente en cada producto).
- **Pedidos:** Flujo básico (pedido, ítems y pago asociado).
- **Roles:** Sistema completo RBAC (`roles`, `permissions`, `role_permissions`, `user_roles`).

---

## Stack Tecnologico
-*FrontEnd* : Next.JS (App Router)
-*BackEnd* : FastAPI 
-*Base de datos*: PostgreSQL
-*ORM*: Prisma
-*UI Components*: shadcn
-*Design System*: TailwindCSS


---

## 1. Diagrama Entidad-Relación (ER)

```mermaid
erDiagram
    USERS ||--o{ USER_ROLES : "tiene"
    ROLES ||--o{ USER_ROLES : "asignado_a"
    ROLES ||--o{ ROLE_PERMISSIONS : "posee"
    PERMISSIONS ||--o{ ROLE_PERMISSIONS : "otorgado_en"

    USERS ||--o{ SESSIONS : "inicia"
    USERS ||--o{ AUTH_TOKENS : "solicita"
    USERS ||--o{ ADDRESSES : "guarda"
    USERS ||--o{ CARTS : "tiene"
    USERS ||--o{ ORDERS : "realiza"
    USERS ||--o{ REVIEWS : "escribe"

    CATEGORIES ||--o{ CATEGORIES : "subcategoria_de"
    CATEGORIES ||--o{ PRODUCTS : "clasifica"
    BRANDS ||--o{ PRODUCTS : "fabrica"

    PRODUCTS ||--o{ PRODUCT_IMAGES : "contiene"
    PRODUCTS ||--o{ PRODUCT_SPECS : "detalla"
    PRODUCTS ||--o{ PROMOTION_ITEMS : "participa_en"
    PRODUCTS ||--o{ CART_ITEMS : "agregado_en"
    PRODUCTS ||--o{ ORDER_ITEMS : "comprado_en"
    PRODUCTS ||--o{ REVIEWS : "recibe"

    PROMOTIONS ||--o{ PROMOTION_ITEMS : "incluye"
    CARTS ||--o{ CART_ITEMS : "contiene"
    ORDERS ||--o{ ORDER_ITEMS : "contiene"
    ORDERS ||--o{ PAYMENTS : "registra"
```

---

## 2. Dominios y Entidades

### 2.1. Autenticación, Usuarios y Roles (RBAC Completo)

Soporta tanto el auto-registro de clientes como la creación/invitación de cuentas por un administrador (`AdminUsersView`), autenticación tradicional por email/contraseña y control granular de permisos.

| Entidad | Campos Clave | Notas de Diseño |
| :--- | :--- | :--- |
| **`users`** | `id` (UUID, PK), `name`, `email` (UNIQUE), `password_hash` (nullable solo mientras una cuenta creada por admin está pendiente de activación), `status` (`ACTIVE`, `INACTIVE`, `SUSPENDED`), `created_source` (`SELF_REGISTER`, `ADMIN_CREATED`), `must_change_password` (BOOLEAN), `email_verified_at` (nullable), `avatar_bg`, `location`, `last_active_at`, `created_at`, `updated_at` | `ordersCount` y `totalSpent` del mock **no se guardan en esta tabla**; se calculan mediante consultas sobre `orders`/`payments`. |
| **`roles`** | `id` (UUID, PK), `slug` (UNIQUE: `admin`, `vip_customer`, `customer`, etc.), `name` (ej. `Administrador`, `Cliente VIP`, `Cliente`), `description`, `is_system` (BOOLEAN), `created_at` | Permite mantener los 3 roles base de la UI y crear nuevos roles administrativos (ej. `Soporte`, `Gestor Catálogo`) sin cambiar código. |
| **`permissions`** | `id` (UUID, PK), `code` (UNIQUE, ej. `products:write`, `orders:manage`, `users:create`, `roles:manage`), `module` (`catalog`, `orders`, `payments`, `users`, `roles`), `description` | Catálogo de capacidades atómicas verificadas en backend/middleware. |
| **`role_permissions`** | `role_id` (FK -> `roles.id`), `permission_id` (FK -> `permissions.id`), PK(`role_id`, `permission_id`) | Relación N:M entre roles y permisos. |
| **`user_roles`** | `user_id` (FK -> `users.id`), `role_id` (FK -> `roles.id`), `is_primary` (BOOLEAN), `assigned_by` (FK nullable -> `users.id`), `assigned_at`, PK(`user_id`, `role_id`) | Soporta múltiples roles por usuario; `is_primary` facilita mostrar un badge principal en la tabla de usuarios. |
| **`sessions`** | `id` (UUID, PK), `user_id` (FK -> `users.id`), `token_hash` (UNIQUE), `ip_address`, `user_agent`, `expires_at`, `revoked_at`, `created_at` | Control de sesiones activas e invalidación inmediata si un usuario pasa a `SUSPENDED`. |
| **`auth_tokens`** | `id` (UUID, PK), `user_id` (FK -> `users.id`), `type` (`EMAIL_VERIFICATION`, `PASSWORD_RESET`, `ADMIN_INVITE`), `token_hash` (UNIQUE), `expires_at`, `used_at`, `created_at` | Cubre activación de cuentas creadas por el admin ("Invitar Nuevo Usuario"), verificación de correo y recuperación de contraseña. |
| **`addresses`** | `id` (UUID, PK), `user_id` (FK -> `users.id`), `label`, `recipient_name`, `phone`, `street_line`, `city`, `region_state`, `postal_code`, `country_code`, `is_default`, `created_at` | Direcciones de envío guardadas por el usuario autenticado. |

---

### 2.2. Catálogo e Inventario Simple

Derivado de `Product`, `ProductSpec`, `CategorySlug` y `CATEGORY_STRIP` (`src/data/mock-products.ts`) y `AdminProductsView`:

| Entidad | Campos Clave | Notas de Diseño |
| :--- | :--- | :--- |
| **`categories`** | `id` (UUID, PK), `parent_id` (FK nullable -> `categories.id`), `slug` (UNIQUE), `name`, `description`, `display_order`, `is_active` | Reemplaza el tipo estático `CategorySlug`. El conteo de productos por categoría se calcula dinámicamente. |
| **`brands`** | `id` (UUID, PK), `slug` (UNIQUE), `name`, `logo_url`, `is_active` | Normaliza `brand` (`Vortex Display`, `Kinetix Gear`, `TechVive Custom`, etc.). |
| **`products`** | `id` (UUID, PK), `sku` (UNIQUE), `slug` (UNIQUE), `name`, `brand_id` (FK -> `brands.id`), `category_id` (FK -> `categories.id`), `short_desc`, `price` (DECIMAL(12,2)), `original_price` (DECIMAL(12,2), nullable), `stock` (INT, CHECK `>= 0`), `low_stock_threshold` (INT, default `12`), `badge` (nullable), `is_active` (BOOLEAN), `created_at`, `updated_at` | **Inventario simple:** el stock vive únicamente en `products.stock` (sin kardex ni almacenes). El descuento al comprar y la reposición manual desde Admin actualizan directamente esta columna dentro de una transacción. |
| **`product_images`** | `id` (UUID, PK), `product_id` (FK -> `products.id`), `url`, `alt_text`, `is_primary`, `sort_order` | Galería de imágenes por producto. |
| **`product_specs`** | `id` (UUID, PK), `product_id` (FK -> `products.id`), `label`, `value`, `sort_order` | Modela `ProductSpec[]` (ej. `Resolución`, `Frecuencia`, `Switches`, `Sensor`). |

---

### 2.3. Promociones y Carrusel Storefront

| Entidad | Campos Clave | Notas de Diseño |
| :--- | :--- | :--- |
| **`promotions`** | `id` (UUID, PK), `name`, `type` (`FLASH_SALE`, `CAMPAIGN`), `starts_at`, `ends_at`, `is_active` | Reemplaza el booleano `isFlashSale` y el temporizador fijo `INITIAL_SECONDS` de `FlashSaleSection`. |
| **`promotion_items`** | `id` (UUID, PK), `promotion_id` (FK -> `promotions.id`), `product_id` (FK -> `products.id`), `promo_price` (DECIMAL(12,2)), `discount_percent` (INT), UNIQUE(`promotion_id`, `product_id`) | Vincula productos a ofertas flash con fecha real de vencimiento. |
| **`hero_slides`** | `id` (UUID, PK), `badge`, `title`, `subtitle`, `price_label`, `price_highlight`, `price_suffix`, `cta_label`, `target_category_id` (FK nullable -> `categories.id`), `image_url`, `sort_order`, `is_active` | Permite administrar `HERO_SLIDES` desde la base de datos. |

---

### 2.4. Carrito, Pedidos Básicos y Pagos

Modelado para un flujo de pedidos **básico y limpio**, manteniendo la separación contable entre pedido y transacción de pago:

| Entidad | Campos Clave | Notas de Diseño |
| :--- | :--- | :--- |
| **`carts`** | `id` (UUID, PK), `user_id` (FK nullable -> `users.id`), `session_token` (UNIQUE, nullable), `updated_at` | Persiste el carrito actual de `CartContext` tanto para visitantes como para usuarios con sesión iniciada. |
| **`cart_items`** | `id` (UUID, PK), `cart_id` (FK -> `carts.id`), `product_id` (FK -> `products.id`), `quantity` (INT, CHECK `> 0`), UNIQUE(`cart_id`, `product_id`) | La cantidad máxima se valida contra `products.stock`. |
| **`orders`** | `id` (UUID, PK), `order_number` (UNIQUE, ej. `#TV-4821`), `user_id` (FK -> `users.id`), `status` (`PENDING`, `PAID`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED`), `subtotal` (DECIMAL(12,2)), `shipping_cost` (DECIMAL(12,2)), `total_amount` (DECIMAL(12,2)), `shipping_address_snapshot` (JSONB), `tracking_code` (nullable), `notes` (nullable), `created_at`, `updated_at` | **Pedido básico:** incluye el estado del pedido, snapshot de la dirección de envío y código de seguimiento simple (sin tablas separadas de logística/bultos). |
| **`order_items`** | `id` (UUID, PK), `order_id` (FK -> `orders.id`), `product_id` (FK -> `products.id`), `product_name_snapshot`, `unit_price` (DECIMAL(12,2)), `quantity` (INT), `line_total` (DECIMAL(12,2)) | Reemplaza el texto plano `itemsSummary` de `AdminPayment` y preserva precio/nombre al momento de compra. |
| **`payments`** | `id` (UUID, PK), `transaction_code` (UNIQUE, ej. `TXN-9482`), `order_id` (FK -> `orders.id`), `method` (`CARD`, `TRANSFER`, `PAYPAL`), `method_detail` (ej. `Visa •••• 4242`), `amount` (DECIMAL(12,2)), `fee` (DECIMAL(12,2)), `status` (`COMPLETED`, `PENDING`, `FAILED`, `REFUNDED`), `paid_at` (nullable), `created_at` | Mantiene los campos exactos requeridos por `AdminPaymentsView` (`TXN-*`, método, comisión, estado) desacoplados del ciclo de vida del pedido. |

---

### 2.5. Reseñas y Suscripciones

| Entidad | Campos Clave | Notas de Diseño |
| :--- | :--- | :--- |
| **`reviews`** | `id` (UUID, PK), `product_id` (FK -> `products.id`), `user_id` (FK -> `users.id`), `rating` (SMALLINT, `1..5`), `comment`, `is_verified_purchase` (BOOLEAN), `created_at`, UNIQUE(`product_id`, `user_id`) | Sustenta `rating` y `reviewsCount` visibles en `ProductCard` y `ProductQuickView`. |
| **`newsletter_subscriptions`** | `id` (UUID, PK), `email` (UNIQUE), `is_active`, `subscribed_at` | Persiste el formulario *"Alertas de Stock & Ofertas"* de `Footer`. |

---

## 3. Reglas Críticas del Modelo

1. **Stock atómico al confirmar pedido:** Al crear/confirmar un pedido, descontar `products.stock` en la misma transacción con condición `WHERE stock >= :quantity`. Si un pedido pasa a `CANCELLED`, devolver `stock += :quantity`.
2. **Creación de cuenta por Admin vs. Auto-registro:**
   - En **auto-registro**, el usuario ingresa su contraseña (`password_hash` inmediato) y recibe rol base `customer`.
   - Cuando un **Admin crea una cuenta**, puede asignar cualquier rol (`admin`, `vip_customer`, `customer`) y se genera un `auth_token` de tipo `ADMIN_INVITE` para que el usuario defina su contraseña al primer ingreso (o se le asigna una contraseña temporal con `must_change_password = true`).
3. **Evaluación de permisos (RBAC):** Los endpoints y vistas protegidas deben verificar códigos de permiso (`permissions.code` vía `user_roles` -> `role_permissions`) y no solo nombres de rol fijos, salvo superadmin.
4. **Precisión monetaria:** Todas las columnas de dinero usan `DECIMAL(12,2)` (o centavos en `INT`).
5. **Índices recomendados:**
   - `users(email)`, `sessions(token_hash)`, `auth_tokens(token_hash)`
   - `products(slug)`, `products(category_id, is_active)`, `products(brand_id)`
   - `orders(user_id, created_at DESC)`, `orders(order_number)`, `payments(order_id, status)`
