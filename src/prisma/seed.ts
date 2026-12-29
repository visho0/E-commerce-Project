import "dotenv/config";
import { db } from "./db.ts";

interface SeedProductInput {
  sku: string;
  slug: string;
  name: string;
  brandSlug: string;
  categorySlug: string;
  price: string;
  originalPrice: string | null;
  discountPercent: number | null;
  isFlashSale: boolean;
  badge: string | null;
  stock: number;
  image: string;
  shortDesc: string;
  specs: { label: string; value: string }[];
  reviews: { userEmail: string; rating: number; comment: string; verified: boolean }[];
}

const CATEGORIES = [
  {
    slug: "pc-gamer",
    name: "PC Gamer",
    description: "PCs armadas con refrigeración optimizada, DDR5 y test de estrés 24h.",
    displayOrder: 1,
  },
  {
    slug: "monitores",
    name: "Monitores",
    description: "Pantallas OLED y Fast IPS de alta tasa de refresco para gaming y creación.",
    displayOrder: 2,
  },
  {
    slug: "mouse",
    name: "Mouse",
    description: "Mouse inalámbricos ultra-ligeros con sensores de grado competitivo.",
    displayOrder: 3,
  },
  {
    slug: "teclados",
    name: "Teclados",
    description: "Teclados mecánicos gasket, hot-swap y switches magnéticos Rapid Trigger.",
    displayOrder: 4,
  },
  {
    slug: "laptops",
    name: "Laptops",
    description: "Portátiles de alto rendimiento para gaming AAA, renderizado y desarrollo.",
    displayOrder: 5,
  },
  {
    slug: "audifonos",
    name: "Audífonos",
    description: "Audio inalámbrico de baja latencia con drivers de neodimio.",
    displayOrder: 6,
  },
  {
    slug: "componentes",
    name: "Componentes",
    description: "Tarjetas gráficas, memorias, fuentes y hardware esencial de actualización.",
    displayOrder: 7,
  },
] as const;

const BRANDS = [
  { slug: "vortex-display", name: "Vortex Display" },
  { slug: "kinetix-gear", name: "Kinetix Gear" },
  { slug: "pulse-labs", name: "Pulse Labs" },
  { slug: "techvive-custom", name: "TechVive Custom" },
  { slug: "aether-silicon", name: "Aether Silicon" },
  { slug: "soniccore", name: "SonicCore" },
  { slug: "techvive-studio", name: "TechVive Studio" },
] as const;

const ROLES = [
  {
    slug: "admin",
    name: "Administrador",
    description: "Acceso completo al panel administrativo y catálogo.",
    isSystem: true,
  },
  {
    slug: "vip_customer",
    name: "Cliente VIP",
    description: "Clientes frecuentes con acceso prioritario a lanzamientos.",
    isSystem: true,
  },
  {
    slug: "customer",
    name: "Cliente",
    description: "Cuenta estándar de comprador en TechVive.",
    isSystem: true,
  },
] as const;

const PERMISSIONS = [
  { code: "catalog:read", module: "catalog", description: "Ver catálogo y stock" },
  { code: "products:write", module: "catalog", description: "Crear y editar productos" },
  { code: "orders:manage", module: "orders", description: "Gestionar estados de pedidos" },
  { code: "payments:manage", module: "payments", description: "Conciliar y reembolsar pagos" },
  { code: "users:manage", module: "users", description: "Gestionar usuarios y roles" },
  { code: "roles:manage", module: "roles", description: "Configurar roles y permisos" },
] as const;

const USERS = [
  {
    name: "Vicente Morales",
    email: "vicente@techvive.cl",
    roleSlug: "admin",
    status: "ACTIVE" as const,
    location: "Santiago, CL",
    avatarBg: "bg-[#08332e] text-[#2dd4bf]",
  },
  {
    name: "Mateo Valdivia",
    email: "mateo.valdivia@gmail.com",
    roleSlug: "vip_customer",
    status: "ACTIVE" as const,
    location: "Viña del Mar, CL",
    avatarBg: "bg-teal-100 text-[#08332e]",
  },
  {
    name: "Sofía Mendoza",
    email: "sofia.mendoza@outlook.com",
    roleSlug: "vip_customer",
    status: "ACTIVE" as const,
    location: "Concepción, CL",
    avatarBg: "bg-emerald-100 text-emerald-900",
  },
  {
    name: "Lucas Fernández",
    email: "l.fernandez@techmail.cl",
    roleSlug: "customer",
    status: "ACTIVE" as const,
    location: "Santiago, CL",
    avatarBg: "bg-sky-100 text-sky-900",
  },
  {
    name: "Valentina Rojas",
    email: "val.rojas@gmail.com",
    roleSlug: "vip_customer",
    status: "ACTIVE" as const,
    location: "Antofagasta, CL",
    avatarBg: "bg-amber-100 text-amber-900",
  },
  {
    name: "Diego Navarro",
    email: "dnavarro@studio.io",
    roleSlug: "customer",
    status: "SUSPENDED" as const,
    location: "Temuco, CL",
    avatarBg: "bg-rose-100 text-rose-900",
  },
  {
    name: "Andrea Silva",
    email: "andrea@techvive.cl",
    roleSlug: "admin",
    status: "ACTIVE" as const,
    location: "Santiago, CL",
    avatarBg: "bg-[#08332e] text-white",
  },
  {
    name: "Camila Paredes",
    email: "camila.p@icloud.com",
    roleSlug: "customer",
    status: "INACTIVE" as const,
    location: "Valdivia, CL",
    avatarBg: "bg-slate-200 text-slate-800",
  },
] as const;

const PRODUCTS_DATA: SeedProductInput[] = [
  {
    sku: "TV-MON-001",
    slug: "monitor-curvo-oled-27-240hz",
    name: 'Monitor Curvo OLED Pro 27" 240Hz QHD',
    brandSlug: "vortex-display",
    categorySlug: "monitores",
    price: "429.99",
    originalPrice: "599.99",
    discountPercent: 28,
    isFlashSale: true,
    badge: "Top Ventas",
    stock: 9,
    image: "/images/prod-monitor.svg",
    shortDesc:
      "Panel OLED antirreflejo de 0.03 ms con cobertura DCI-P3 del 99% y soporte ergonómico ajustable.",
    specs: [
      { label: "Resolución", value: "2560 × 1440 (QHD)" },
      { label: "Frecuencia", value: "240 Hz" },
      { label: "Tiempo de Respuesta", value: "0.03 ms GTG" },
      { label: "Conectividad", value: "2× HDMI 2.1, DisplayPort 1.4, USB-C" },
    ],
    reviews: [
      {
        userEmail: "mateo.valdivia@gmail.com",
        rating: 5,
        comment: "Los negros del OLED y los 240Hz se sienten inmediatos en FPS competitivos.",
        verified: true,
      },
      {
        userEmail: "sofia.mendoza@outlook.com",
        rating: 5,
        comment: "Excelente calibración de color out-of-the-box para edición y gaming.",
        verified: true,
      },
    ],
  },
  {
    sku: "TV-KEY-002",
    slug: "teclado-mecanico-75-custom-pro",
    name: "Teclado Mecánico 75% Gasket Hot-Swap RGB",
    brandSlug: "kinetix-gear",
    categorySlug: "teclados",
    price: "89.99",
    originalPrice: "124.99",
    discountPercent: 28,
    isFlashSale: true,
    badge: "Hot-Swap",
    stock: 24,
    image: "/images/prod-keyboard.jpg",
    shortDesc:
      "Chasis de aluminio CNC con keycaps PBT double-shot, switches lineales prelubricados y triple modo inalámbrico.",
    specs: [
      { label: "Formato", value: "75% Compacto (82 teclas)" },
      { label: "Switches", value: "Lineales Prelubricados 45g" },
      { label: "Conexión", value: "USB-C / 2.4 GHz / Bluetooth 5.3" },
      { label: "Keycaps", value: "PBT Double-Shot Perfil Cherry" },
    ],
    reviews: [
      {
        userEmail: "sofia.mendoza@outlook.com",
        rating: 5,
        comment: "Sonido cremoso sin hacer mods y la batería en 2.4GHz dura semanas.",
        verified: true,
      },
      {
        userEmail: "l.fernandez@techmail.cl",
        rating: 5,
        comment: "El knob de aluminio y el peso del chasis se sienten súper premium.",
        verified: false,
      },
    ],
  },
  {
    sku: "TV-MOU-003",
    slug: "mouse-esports-wireless-54g",
    name: "Mouse Gamer Wireless Ultra-Ligero 54g",
    brandSlug: "pulse-labs",
    categorySlug: "mouse",
    price: "64.99",
    originalPrice: "89.99",
    discountPercent: 28,
    isFlashSale: true,
    badge: "54g Ultra-Light",
    stock: 17,
    image: "/images/prod-mouse.svg",
    shortDesc:
      "Diseñado para juego competitivo con sensor óptico de 26.000 DPI, polling rate de 4000 Hz y skates de PTFE puro.",
    specs: [
      { label: "Sensor", value: "Óptico 26.000 DPI" },
      { label: "Peso", value: "54 gramos" },
      { label: "Polling Rate", value: "Hasta 4000 Hz inalámbrico" },
      { label: "Batería", value: "Hasta 80 horas continuas" },
    ],
    reviews: [
      {
        userEmail: "mateo.valdivia@gmail.com",
        rating: 5,
        comment: "Súper liviano, sin flex en la carcasa y el dongle 4K es muy estable.",
        verified: true,
      },
      {
        userEmail: "val.rojas@gmail.com",
        rating: 5,
        comment: "Ideal para claw grip, los clicks ópticos no tienen doble click.",
        verified: true,
      },
    ],
  },
  {
    sku: "TV-PCG-004",
    slug: "pc-gamer-obsidian-rtx-series",
    name: "PC Gamer Obsidian Ultra — Ryzen 7 + 32GB DDR5",
    brandSlug: "techvive-custom",
    categorySlug: "pc-gamer",
    price: "1349.99",
    originalPrice: "1879.99",
    discountPercent: 28,
    isFlashSale: true,
    badge: "Armado Pro",
    stock: 5,
    image: "/images/prod-pc-gamer.jpg",
    shortDesc:
      "Ensamblada y testeada con flujo de aire optimizado, refrigeración líquida 240mm y SSD NVMe PCIe 4.0 de 2 TB.",
    specs: [
      { label: "Procesador", value: "8 Núcleos / 16 Hilos 5.0 GHz" },
      { label: "Gráficos", value: "12 GB GDDR6X Ray Tracing" },
      { label: "Memoria RAM", value: "32 GB DDR5 6000 MHz" },
      { label: "Almacenamiento", value: "2 TB NVMe Gen4 (7000 MB/s)" },
    ],
    reviews: [
      {
        userEmail: "mateo.valdivia@gmail.com",
        rating: 5,
        comment: "Llegó impecablemente embalada, cableado limpio y temperaturas bajo 65°C.",
        verified: true,
      },
    ],
  },
  {
    sku: "TV-GPU-005",
    slug: "gpu-triple-fan-16gb-edition",
    name: "Tarjeta Gráfica Triple-Fan 16GB OC Edition",
    brandSlug: "aether-silicon",
    categorySlug: "componentes",
    price: "689.99",
    originalPrice: "959.99",
    discountPercent: 28,
    isFlashSale: true,
    badge: "16GB VRAM",
    stock: 7,
    image: "/images/prod-gpu.jpg",
    shortDesc:
      "Disipación de triple ventilador con cámara de vapor, backplate metálico y rendimiento ideal para gaming 1440p/4K.",
    specs: [
      { label: "Memoria", value: "16 GB GDDR6X 256-bit" },
      { label: "Refrigeración", value: "Triple Ventilador Axial + Vapor Chamber" },
      { label: "Salidas", value: "3× DisplayPort 1.4a, 1× HDMI 2.1" },
      { label: "Fuente Recomendada", value: "750W 80+ Gold" },
    ],
    reviews: [
      {
        userEmail: "l.fernandez@techmail.cl",
        rating: 5,
        comment: "Silenciosa incluso bajo carga 1440p ultra y cero coil whine.",
        verified: true,
      },
    ],
  },
  {
    sku: "TV-AUD-006",
    slug: "audifonos-wireless-studio-7-1",
    name: "Audífonos Esports Wireless Low-Latency",
    brandSlug: "soniccore",
    categorySlug: "audifonos",
    price: "119.00",
    originalPrice: "149.00",
    discountPercent: null,
    isFlashSale: false,
    badge: null,
    stock: 31,
    image: "/images/prod-headset.svg",
    shortDesc:
      "Drivers magnéticos de 50mm, almohadillas de espuma viscoelástica respirable y micrófono desmontable con cancelación.",
    specs: [
      { label: "Drivers", value: "50 mm Neodimio" },
      { label: "Conectividad", value: "2.4 GHz Baja Latencia + Bluetooth" },
      { label: "Autonomía", value: "50 horas" },
      { label: "Peso", value: "278 gramos" },
    ],
    reviews: [
      {
        userEmail: "val.rojas@gmail.com",
        rating: 5,
        comment: "Muy cómodos para sesiones largas, no aprietan con lentes.",
        verified: true,
      },
      {
        userEmail: "camila.p@icloud.com",
        rating: 4,
        comment: "Buen audio espacial y micrófono claro para Discord.",
        verified: false,
      },
    ],
  },
  {
    sku: "TV-LAP-007",
    slug: "laptop-creator-pro-16-165hz",
    name: 'Laptop Gamer & Creator 16" QHD 165Hz',
    brandSlug: "techvive-studio",
    categorySlug: "laptops",
    price: "1199.00",
    originalPrice: "1450.00",
    discountPercent: null,
    isFlashSale: false,
    badge: "Chasis Aluminio",
    stock: 11,
    image: "/images/prod-laptop.svg",
    shortDesc:
      "Equilibrio perfecto entre portabilidad y potencia bruta para gaming AAA, renderizado 3D y desarrollo.",
    specs: [
      { label: "Pantalla", value: '16" IPS QHD+ 165 Hz 100% sRGB' },
      { label: "RAM", value: "32 GB DDR5" },
      { label: "Almacenamiento", value: "1 TB NVMe PCIe 4.0" },
      { label: "Peso", value: "1.95 kg" },
    ],
    reviews: [
      {
        userEmail: "val.rojas@gmail.com",
        rating: 5,
        comment: "Compila proyectos grandes rapidísimo y la pantalla QHD+ es nítida.",
        verified: true,
      },
    ],
  },
  {
    sku: "TV-MON-008",
    slug: "monitor-ips-24-180hz-esports",
    name: 'Monitor Esports 24.5" Fast IPS 180Hz',
    brandSlug: "vortex-display",
    categorySlug: "monitores",
    price: "159.99",
    originalPrice: "219.99",
    discountPercent: null,
    isFlashSale: false,
    badge: "Mejor Calidad/Precio",
    stock: 28,
    image: "/images/prod-monitor.svg",
    shortDesc:
      "Fluidez competitiva en tamaño ideal para FPS, bordes ultrafinos y compatibilidad con Adaptive Sync.",
    specs: [
      { label: "Resolución", value: "1920 × 1080 (Full HD)" },
      { label: "Frecuencia", value: "180 Hz" },
      { label: "Panel", value: "Fast IPS 1 ms" },
      { label: "Montaje", value: "VESA 100×100 mm" },
    ],
    reviews: [
      {
        userEmail: "camila.p@icloud.com",
        rating: 5,
        comment: "Imbatible por el precio, cero ghosting notable a 180Hz.",
        verified: true,
      },
    ],
  },
  {
    sku: "TV-PCG-009",
    slug: "pc-gamer-compact-airflow-starter",
    name: "PC Gamer Compact Airflow — 16GB + NVMe 1TB",
    brandSlug: "techvive-custom",
    categorySlug: "pc-gamer",
    price: "899.00",
    originalPrice: "1049.00",
    discountPercent: null,
    isFlashSale: false,
    badge: null,
    stock: 8,
    image: "/images/prod-pc-gamer.jpg",
    shortDesc:
      "Torre micro-ATX frontal mallado con ventiladores silenciosos PWM, lista para jugar en 1080p/1440p alto.",
    specs: [
      { label: "Procesador", value: "6 Núcleos / 12 Hilos 4.7 GHz" },
      { label: "Gráficos", value: "8 GB GDDR6" },
      { label: "Memoria RAM", value: "16 GB DDR5" },
      { label: "Almacenamiento", value: "1 TB SSD NVMe" },
    ],
    reviews: [
      {
        userEmail: "l.fernandez@techmail.cl",
        rating: 5,
        comment: "Compacta, silenciosa y lista para jugar apenas se conecta.",
        verified: true,
      },
    ],
  },
  {
    sku: "TV-KEY-010",
    slug: "teclado-magnetico-hall-effect-65",
    name: "Teclado Magnético Rapid Trigger 65%",
    brandSlug: "kinetix-gear",
    categorySlug: "teclados",
    price: "129.00",
    originalPrice: "159.00",
    discountPercent: null,
    isFlashSale: false,
    badge: "Rapid Trigger",
    stock: 14,
    image: "/images/prod-keyboard.jpg",
    shortDesc:
      "Switches magnéticos Hall Effect con punto de actuación ajustable desde 0.1 mm hasta 4.0 mm para respuesta instantánea.",
    specs: [
      { label: "Formato", value: "65% (68 teclas)" },
      { label: "Switches", value: "Magnéticos Hall Effect" },
      { label: "Polling Rate", value: "8000 Hz por cable" },
      { label: "Actuación", value: "0.1 mm – 4.0 mm configurable" },
    ],
    reviews: [
      {
        userEmail: "mateo.valdivia@gmail.com",
        rating: 5,
        comment: "El counter-strafing con Rapid Trigger a 0.2mm cambia el juego por completo.",
        verified: true,
      },
    ],
  },
];

const HERO_SLIDES = [
  {
    badge: "BLACK FRIDAY TECH",
    title: "Monitores & Setups Gamer",
    subtitle: "Pantallas OLED 240Hz, teclados gasket y periféricos de torneo",
    priceLabel: "Desde",
    priceHighlight: "$159.99",
    priceSuffix: "Solo hoy",
    ctaLabel: "Comprar Ahora",
    targetCategorySlug: "monitores",
    imageUrl: "/images/hero-monitor-setup.jpg",
    sortOrder: 1,
  },
  {
    badge: "NUEVA GENERACIÓN",
    title: "PCs Gamer de Potencia Extrema",
    subtitle: "Refrigeración líquida, DDR5 y gráficas de última serie",
    priceLabel: "Desde",
    priceHighlight: "$899.00",
    priceSuffix: "Envío Gratis",
    ctaLabel: "Ver Equipos",
    targetCategorySlug: "pc-gamer",
    imageUrl: "/images/hero-gpu-pc.jpg",
    sortOrder: 2,
  },
  {
    badge: "ESPORTS PRO",
    title: "Teclados & Mouse Ultra-Ligeros",
    subtitle: "Switches magnéticos Rapid Trigger y sensores 26K DPI",
    priceLabel: "Desde",
    priceHighlight: "$49.99",
    priceSuffix: "Stock Limitado",
    ctaLabel: "Explorar Periféricos",
    targetCategorySlug: "teclados",
    imageUrl: "/images/prod-keyboard.jpg",
    sortOrder: 3,
  },
  {
    badge: "ARMADO PRO",
    title: "Workstations & Builds Custom",
    subtitle: "Ensamble certificado, cableado limpio y test de estrés 24h",
    priceLabel: "Desde",
    priceHighlight: "$1,349",
    priceSuffix: "Garantía 2 años",
    ctaLabel: "Ver Builds",
    targetCategorySlug: "pc-gamer",
    imageUrl: "/images/prod-pc-gamer.jpg",
    sortOrder: 4,
  },
] as const;

async function main() {
  console.log("[Seed] Iniciando seed de TechVive en PostgreSQL...");

  // 1. Categories
  const categoryBySlug = new Map<string, string>();
  for (const cat of CATEGORIES) {
    const existing = await db.orm.public.Category.where({ slug: cat.slug }).first();
    if (existing) {
      await db.orm.public.Category.where({ id: existing.id }).update({
        name: cat.name,
        description: cat.description,
        displayOrder: cat.displayOrder,
        isActive: true,
      });
      categoryBySlug.set(cat.slug, existing.id);
    } else {
      const created = await db.orm.public.Category.create({
        slug: cat.slug,
        name: cat.name,
        description: cat.description,
        displayOrder: cat.displayOrder,
        isActive: true,
      });
      categoryBySlug.set(cat.slug, created.id);
    }
  }

  // 2. Brands
  const brandBySlug = new Map<string, string>();
  for (const brand of BRANDS) {
    const existing = await db.orm.public.Brand.where({ slug: brand.slug }).first();
    if (existing) {
      await db.orm.public.Brand.where({ id: existing.id }).update({
        name: brand.name,
        isActive: true,
      });
      brandBySlug.set(brand.slug, existing.id);
    } else {
      const created = await db.orm.public.Brand.create({
        slug: brand.slug,
        name: brand.name,
        isActive: true,
      });
      brandBySlug.set(brand.slug, created.id);
    }
  }

  // 3. Roles & Permissions
  const roleBySlug = new Map<string, string>();
  for (const role of ROLES) {
    const existing = await db.orm.public.Role.where({ slug: role.slug }).first();
    if (existing) {
      roleBySlug.set(role.slug, existing.id);
    } else {
      const created = await db.orm.public.Role.create(role);
      roleBySlug.set(role.slug, created.id);
    }
  }

  const permByCode = new Map<string, string>();
  for (const perm of PERMISSIONS) {
    const existing = await db.orm.public.Permission.where({ code: perm.code }).first();
    if (existing) {
      permByCode.set(perm.code, existing.id);
    } else {
      const created = await db.orm.public.Permission.create(perm);
      permByCode.set(perm.code, created.id);
    }
  }

  const adminRoleId = roleBySlug.get("admin")!;
  for (const permId of permByCode.values()) {
    const exists = await db.orm.public.RolePermission.where({
      roleId: adminRoleId,
      permissionId: permId,
    }).first();
    if (!exists) {
      await db.orm.public.RolePermission.create({
        roleId: adminRoleId,
        permissionId: permId,
      });
    }
  }

  // 4. Users
  const userByEmail = new Map<string, string>();
  for (const u of USERS) {
    let existing = await db.orm.public.User.where({ email: u.email }).first();
    if (!existing) {
      existing = await db.orm.public.User.create({
        name: u.name,
        email: u.email,
        status: u.status,
        createdSource: "ADMIN_CREATED",
        mustChangePassword: false,
        avatarBg: u.avatarBg,
        location: u.location,
        lastActiveAt: new Date(),
      });
    }
    userByEmail.set(u.email, existing.id);

    const roleId = roleBySlug.get(u.roleSlug)!;
    const hasRole = await db.orm.public.UserRole.where({
      userId: existing.id,
      roleId,
    }).first();
    if (!hasRole) {
      await db.orm.public.UserRole.create({
        userId: existing.id,
        roleId,
        isPrimary: true,
      });
    }
  }

  // 5. Products, Images, Specs, Reviews
  const productBySlug = new Map<string, string>();
  const flashItemsToSeed: { productId: string; promoPrice: string; discountPercent: number }[] = [];

  for (const item of PRODUCTS_DATA) {
    const brandId = brandBySlug.get(item.brandSlug)!;
    const categoryId = categoryBySlug.get(item.categorySlug)!;

    const existing = await db.orm.public.Product.where({ slug: item.slug }).first();
    let productId: string;

    if (existing) {
      await db.orm.public.Product.where({ id: existing.id }).update({
        sku: item.sku,
        name: item.name,
        brandId,
        categoryId,
        shortDesc: item.shortDesc,
        price: item.price,
        originalPrice: item.originalPrice,
        stock: item.stock,
        lowStockThreshold: 12,
        badge: item.badge,
        isActive: true,
      });
      productId = existing.id;

      // Refresh images & specs cleanly
      await db.orm.public.ProductImage.where({ productId }).deleteAll();
      await db.orm.public.ProductSpec.where({ productId }).deleteAll();
    } else {
      const created = await db.orm.public.Product.create({
        sku: item.sku,
        slug: item.slug,
        name: item.name,
        brandId,
        categoryId,
        shortDesc: item.shortDesc,
        price: item.price,
        originalPrice: item.originalPrice,
        stock: item.stock,
        lowStockThreshold: 12,
        badge: item.badge,
        isActive: true,
      });
      productId = created.id;
    }

    productBySlug.set(item.slug, productId);

    await db.orm.public.ProductImage.create({
      productId,
      url: item.image,
      altText: item.name,
      isPrimary: true,
      sortOrder: 0,
    });

    for (let i = 0; i < item.specs.length; i++) {
      const spec = item.specs[i]!;
      await db.orm.public.ProductSpec.create({
        productId,
        label: spec.label,
        value: spec.value,
        sortOrder: i,
      });
    }

    for (const rev of item.reviews) {
      const userId = userByEmail.get(rev.userEmail);
      if (!userId) continue;
      const existingReview = await db.orm.public.Review.where({
        productId,
        userId,
      }).first();
      if (!existingReview) {
        await db.orm.public.Review.create({
          productId,
          userId,
          rating: rev.rating,
          comment: rev.comment,
          isVerifiedPurchase: rev.verified,
        });
      }
    }

    if (item.isFlashSale && item.discountPercent !== null) {
      flashItemsToSeed.push({
        productId,
        promoPrice: item.price,
        discountPercent: item.discountPercent,
      });
    }
  }

  // 6. Active Flash Sale Promotion
  const promoName = "TechVive Flash Sale";
  const now = new Date();
  const startsAt = new Date(now.getTime() - 60 * 60 * 1000);
  const endsAt = new Date(now.getTime() + 2 * 60 * 60 * 1000 + 24 * 60 * 1000);

  let flashPromo = await db.orm.public.Promotion.where({ name: promoName }).first();
  if (flashPromo) {
    await db.orm.public.Promotion.where({ id: flashPromo.id }).update({
      type: "FLASH_SALE",
      startsAt,
      endsAt,
      isActive: true,
    });
    await db.orm.public.PromotionItem.where({ promotionId: flashPromo.id }).deleteAll();
  } else {
    flashPromo = await db.orm.public.Promotion.create({
      name: promoName,
      type: "FLASH_SALE",
      startsAt,
      endsAt,
      isActive: true,
    });
  }

  for (const fi of flashItemsToSeed) {
    await db.orm.public.PromotionItem.create({
      promotionId: flashPromo.id,
      productId: fi.productId,
      promoPrice: fi.promoPrice,
      discountPercent: fi.discountPercent,
    });
  }

  // 7. Hero Slides
  const existingSlides = await db.orm.public.HeroSlide.all();
  for (const slide of HERO_SLIDES) {
    const targetCategoryId = categoryBySlug.get(slide.targetCategorySlug) ?? null;
    const match = existingSlides.find((s) => s.title === slide.title);
    if (match) {
      await db.orm.public.HeroSlide.where({ id: match.id }).update({
        badge: slide.badge,
        subtitle: slide.subtitle,
        priceLabel: slide.priceLabel,
        priceHighlight: slide.priceHighlight,
        priceSuffix: slide.priceSuffix,
        ctaLabel: slide.ctaLabel,
        targetCategoryId,
        imageUrl: slide.imageUrl,
        sortOrder: slide.sortOrder,
        isActive: true,
      });
    } else {
      await db.orm.public.HeroSlide.create({
        badge: slide.badge,
        title: slide.title,
        subtitle: slide.subtitle,
        priceLabel: slide.priceLabel,
        priceHighlight: slide.priceHighlight,
        priceSuffix: slide.priceSuffix,
        ctaLabel: slide.ctaLabel,
        targetCategoryId,
        imageUrl: slide.imageUrl,
        sortOrder: slide.sortOrder,
        isActive: true,
      });
    }
  }

  // 8. Sample Orders & Payments (idempotent by orderNumber)
  const sampleOrders = [
    {
      orderNumber: "#TV-4821",
      userEmail: "mateo.valdivia@gmail.com",
      status: "PAID" as const,
      productSlug: "pc-gamer-obsidian-rtx-series",
      unitPrice: "1349.99",
      quantity: 1,
      txnCode: "TXN-9482",
      method: "CARD" as const,
      methodDetail: "Visa •••• 4242",
      fee: "39.15",
      paymentStatus: "COMPLETED" as const,
    },
    {
      orderNumber: "#TV-4820",
      userEmail: "sofia.mendoza@outlook.com",
      status: "SHIPPED" as const,
      productSlug: "monitor-curvo-oled-27-240hz",
      unitPrice: "429.99",
      quantity: 1,
      txnCode: "TXN-9481",
      method: "PAYPAL" as const,
      methodDetail: "PayPal Express",
      fee: "17.68",
      paymentStatus: "COMPLETED" as const,
    },
  ];

  for (const ord of sampleOrders) {
    const existingOrder = await db.orm.public.Order.where({
      orderNumber: ord.orderNumber,
    }).first();
    if (!existingOrder) {
      const userId = userByEmail.get(ord.userEmail)!;
      const productId = productBySlug.get(ord.productSlug)!;
      const prod = PRODUCTS_DATA.find((p) => p.slug === ord.productSlug)!;

      const createdOrder = await db.orm.public.Order.create({
        orderNumber: ord.orderNumber,
        userId,
        status: ord.status,
        subtotal: ord.unitPrice,
        shippingCost: "0.00",
        totalAmount: ord.unitPrice,
        shippingAddressSnapshot: {
          recipientName: ord.userEmail,
          city: "Santiago",
          countryCode: "CL",
        },
        trackingCode: ord.status === "SHIPPED" ? "TV-TRACK-88412" : null,
      });

      await db.orm.public.OrderItem.create({
        orderId: createdOrder.id,
        productId,
        productNameSnapshot: prod.name,
        unitPrice: ord.unitPrice,
        quantity: ord.quantity,
        lineTotal: ord.unitPrice,
      });

      await db.orm.public.Payment.create({
        transactionCode: ord.txnCode,
        orderId: createdOrder.id,
        method: ord.method,
        methodDetail: ord.methodDetail,
        amount: ord.unitPrice,
        fee: ord.fee,
        status: ord.paymentStatus,
        paidAt: new Date(),
      });
    }
  }

  console.log(
    `[Seed] Completado: ${CATEGORIES.length} categorías, ${BRANDS.length} marcas, ${PRODUCTS_DATA.length} productos, ${HERO_SLIDES.length} hero slides, ${USERS.length} usuarios.`
  );
  await db.close();
}

main().catch(async (err) => {
  console.error("[Seed] Error ejecutando seed:", err);
  await db.close();
  process.exit(1);
});
