export type CategorySlug =
  | "all"
  | "pc-gamer"
  | "monitores"
  | "mouse"
  | "teclados"
  | "laptops"
  | "audifonos"
  | "componentes";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: Exclude<CategorySlug, "all">;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  isFlashSale?: boolean;
  badge?: string;
  stock: number;
  shortDesc: string;
  specs: ProductSpec[];
}

export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  priceHighlight: string;
  priceSuffix: string;
  ctaLabel: string;
  targetCategory: CategorySlug;
  image: string;
}

export interface CategoryStripItem {
  slug: Exclude<CategorySlug, "all">;
  label: string;
  count: number;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-monitors",
    badge: "BLACK FRIDAY TECH",
    title: "Monitores & Setups Gamer",
    subtitle: "Pantallas OLED 240Hz, teclados gasket y periféricos de torneo",
    priceLabel: "Desde",
    priceHighlight: "$159.99",
    priceSuffix: "Solo hoy",
    ctaLabel: "Comprar Ahora",
    targetCategory: "monitores",
    image: "/images/hero-monitor-setup.jpg",
  },
  {
    id: "slide-pcs",
    badge: "NUEVA GENERACIÓN",
    title: "PCs Gamer de Potencia Extrema",
    subtitle: "Refrigeración líquida, DDR5 y gráficas de última serie",
    priceLabel: "Desde",
    priceHighlight: "$899.00",
    priceSuffix: "Envío Gratis",
    ctaLabel: "Ver Equipos",
    targetCategory: "pc-gamer",
    image: "/images/hero-gpu-pc.jpg",
  },
  {
    id: "slide-peripherals",
    badge: "ESPORTS PRO",
    title: "Teclados & Mouse Ultra-Ligeros",
    subtitle: "Switches magnéticos Rapid Trigger y sensores 26K DPI",
    priceLabel: "Desde",
    priceHighlight: "$49.99",
    priceSuffix: "Stock Limitado",
    ctaLabel: "Explorar Periféricos",
    targetCategory: "teclados",
    image: "/images/prod-keyboard.jpg",
  },
  {
    id: "slide-custom-builds",
    badge: "ARMADO PRO",
    title: "Workstations & Builds Custom",
    subtitle: "Ensamble certificado, cableado limpio y test de estrés 24h",
    priceLabel: "Desde",
    priceHighlight: "$1,349",
    priceSuffix: "Garantía 2 años",
    ctaLabel: "Ver Builds",
    targetCategory: "pc-gamer",
    image: "/images/prod-pc-gamer.jpg",
  },
];

export const CATEGORY_STRIP: CategoryStripItem[] = [
  { slug: "pc-gamer", label: "PC Gamer", count: 14 },
  { slug: "monitores", label: "Monitores", count: 18 },
  { slug: "mouse", label: "Mouse", count: 22 },
  { slug: "teclados", label: "Teclados", count: 19 },
  { slug: "laptops", label: "Laptops", count: 11 },
  { slug: "audifonos", label: "Audífonos", count: 16 },
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    slug: "monitor-curvo-oled-27-240hz",
    name: "Monitor Curvo OLED Pro 27\" 240Hz QHD",
    brand: "Vortex Display",
    category: "monitores",
    categoryLabel: "Monitores",
    price: 429.99,
    originalPrice: 599.99,
    discountPercent: 28,
    rating: 4.9,
    reviewsCount: 142,
    image: "/images/prod-monitor.svg",
    isFlashSale: true,
    badge: "Top Ventas",
    stock: 9,
    shortDesc:
      "Panel OLED antirreflejo de 0.03 ms con cobertura DCI-P3 del 99% y soporte ergonómico ajustable.",
    specs: [
      { label: "Resolución", value: "2560 × 1440 (QHD)" },
      { label: "Frecuencia", value: "240 Hz" },
      { label: "Tiempo de Respuesta", value: "0.03 ms GTG" },
      { label: "Conectividad", value: "2× HDMI 2.1, DisplayPort 1.4, USB-C" },
    ],
  },
  {
    id: "prod-2",
    slug: "teclado-mecanico-75-custom-pro",
    name: "Teclado Mecánico 75% Gasket Hot-Swap RGB",
    brand: "Kinetix Gear",
    category: "teclados",
    categoryLabel: "Teclados",
    price: 89.99,
    originalPrice: 124.99,
    discountPercent: 28,
    rating: 4.8,
    reviewsCount: 215,
    image: "/images/prod-keyboard.jpg",
    isFlashSale: true,
    badge: "Hot-Swap",
    stock: 24,
    shortDesc:
      "Chasis de aluminio CNC con keycaps PBT double-shot, switches lineales prelubricados y triple modo inalámbrico.",
    specs: [
      { label: "Formato", value: "75% Compacto (82 teclas)" },
      { label: "Switches", value: "Lineales Prelubricados 45g" },
      { label: "Conexión", value: "USB-C / 2.4 GHz / Bluetooth 5.3" },
      { label: "Keycaps", value: "PBT Double-Shot Perfil Cherry" },
    ],
  },
  {
    id: "prod-3",
    slug: "mouse-esports-wireless-54g",
    name: "Mouse Gamer Wireless Ultra-Ligero 54g",
    brand: "Pulse Labs",
    category: "mouse",
    categoryLabel: "Mouse",
    price: 64.99,
    originalPrice: 89.99,
    discountPercent: 28,
    rating: 4.9,
    reviewsCount: 318,
    image: "/images/prod-mouse.svg",
    isFlashSale: true,
    badge: "54g Ultra-Light",
    stock: 17,
    shortDesc:
      "Diseñado para juego competitivo con sensor óptico de 26.000 DPI, polling rate de 4000 Hz y skates de PTFE puro.",
    specs: [
      { label: "Sensor", value: "Óptico 26.000 DPI" },
      { label: "Peso", value: "54 gramos" },
      { label: "Polling Rate", value: "Hasta 4000 Hz inalámbrico" },
      { label: "Batería", value: "Hasta 80 horas continuas" },
    ],
  },
  {
    id: "prod-4",
    slug: "pc-gamer-obsidian-rtx-series",
    name: "PC Gamer Obsidian Ultra — Ryzen 7 + 32GB DDR5",
    brand: "TechVive Custom",
    category: "pc-gamer",
    categoryLabel: "PC Gamer",
    price: 1349.99,
    originalPrice: 1879.99,
    discountPercent: 28,
    rating: 5.0,
    reviewsCount: 64,
    image: "/images/prod-pc-gamer.jpg",
    isFlashSale: true,
    badge: "Armado Pro",
    stock: 5,
    shortDesc:
      "Ensamblada y testeada con flujo de aire optimizado, refrigeración líquida 240mm y SSD NVMe PCIe 4.0 de 2 TB.",
    specs: [
      { label: "Procesador", value: "8 Núcleos / 16 Hilos 5.0 GHz" },
      { label: "Gráficos", value: "12 GB GDDR6X Ray Tracing" },
      { label: "Memoria RAM", value: "32 GB DDR5 6000 MHz" },
      { label: "Almacenamiento", value: "2 TB NVMe Gen4 (7000 MB/s)" },
    ],
  },
  {
    id: "prod-5",
    slug: "gpu-triple-fan-16gb-edition",
    name: "Tarjeta Gráfica Triple-Fan 16GB OC Edition",
    brand: "Aether Silicon",
    category: "componentes",
    categoryLabel: "Componentes",
    price: 689.99,
    originalPrice: 959.99,
    discountPercent: 28,
    rating: 4.8,
    reviewsCount: 89,
    image: "/images/prod-gpu.jpg",
    isFlashSale: true,
    badge: "16GB VRAM",
    stock: 7,
    shortDesc:
      "Disipación de triple ventilador con cámara de vapor, backplate metálico y rendimiento ideal para gaming 1440p/4K.",
    specs: [
      { label: "Memoria", value: "16 GB GDDR6X 256-bit" },
      { label: "Refrigeración", value: "Triple Ventilador Axial + Vapor Chamber" },
      { label: "Salidas", value: "3× DisplayPort 1.4a, 1× HDMI 2.1" },
      { label: "Fuente Recomendada", value: "750W 80+ Gold" },
    ],
  },
  {
    id: "prod-6",
    slug: "audifonos-wireless-studio-7-1",
    name: "Audífonos Esports Wireless Low-Latency",
    brand: "SonicCore",
    category: "audifonos",
    categoryLabel: "Audífonos",
    price: 119.0,
    originalPrice: 149.0,
    discountPercent: 20,
    rating: 4.7,
    reviewsCount: 129,
    image: "/images/prod-headset.svg",
    isFlashSale: false,
    stock: 31,
    shortDesc:
      "Drivers magnéticos de 50mm, almohadillas de espuma viscoelástica respirable y micrófono desmontable con cancelación.",
    specs: [
      { label: "Drivers", value: "50 mm Neodimio" },
      { label: "Conectividad", value: "2.4 GHz Baja Latencia + Bluetooth" },
      { label: "Autonomía", value: "50 horas" },
      { label: "Peso", value: "278 gramos" },
    ],
  },
  {
    id: "prod-7",
    slug: "laptop-creator-pro-16-165hz",
    name: "Laptop Gamer & Creator 16\" QHD 165Hz",
    brand: "TechVive Studio",
    category: "laptops",
    categoryLabel: "Laptops",
    price: 1199.0,
    originalPrice: 1450.0,
    discountPercent: 17,
    rating: 4.9,
    reviewsCount: 73,
    image: "/images/prod-laptop.svg",
    isFlashSale: false,
    badge: "Chasis Aluminio",
    stock: 11,
    shortDesc:
      "Equilibrio perfecto entre portabilidad y potencia bruta para gaming AAA, renderizado 3D y desarrollo.",
    specs: [
      { label: "Pantalla", value: "16\" IPS QHD+ 165 Hz 100% sRGB" },
      { label: "RAM", value: "32 GB DDR5" },
      { label: "Almacenamiento", value: "1 TB NVMe PCIe 4.0" },
      { label: "Peso", value: "1.95 kg" },
    ],
  },
  {
    id: "prod-8",
    slug: "monitor-ips-24-180hz-esports",
    name: "Monitor Esports 24.5\" Fast IPS 180Hz",
    brand: "Vortex Display",
    category: "monitores",
    categoryLabel: "Monitores",
    price: 159.99,
    originalPrice: 219.99,
    discountPercent: 27,
    rating: 4.7,
    reviewsCount: 194,
    image: "/images/prod-monitor.svg",
    isFlashSale: false,
    badge: "Mejor Calidad/Precio",
    stock: 28,
    shortDesc:
      "Fluidez competitiva en tamaño ideal para FPS, bordes ultrafinos y compatibilidad con Adaptive Sync.",
    specs: [
      { label: "Resolución", value: "1920 × 1080 (Full HD)" },
      { label: "Frecuencia", value: "180 Hz" },
      { label: "Panel", value: "Fast IPS 1 ms" },
      { label: "Montaje", value: "VESA 100×100 mm" },
    ],
  },
  {
    id: "prod-9",
    slug: "pc-gamer-compact-airflow-starter",
    name: "PC Gamer Compact Airflow — 16GB + NVMe 1TB",
    brand: "TechVive Custom",
    category: "pc-gamer",
    categoryLabel: "PC Gamer",
    price: 899.0,
    originalPrice: 1049.0,
    discountPercent: 14,
    rating: 4.8,
    reviewsCount: 52,
    image: "/images/prod-pc-gamer.jpg",
    isFlashSale: false,
    stock: 8,
    shortDesc:
      "Torre micro-ATX frontal mallado con ventiladores silenciosos PWM, lista para jugar en 1080p/1440p alto.",
    specs: [
      { label: "Procesador", value: "6 Núcleos / 12 Hilos 4.7 GHz" },
      { label: "Gráficos", value: "8 GB GDDR6" },
      { label: "Memoria RAM", value: "16 GB DDR5" },
      { label: "Almacenamiento", value: "1 TB SSD NVMe" },
    ],
  },
  {
    id: "prod-10",
    slug: "teclado-magnetico-hall-effect-65",
    name: "Teclado Magnético Rapid Trigger 65%",
    brand: "Kinetix Gear",
    category: "teclados",
    categoryLabel: "Teclados",
    price: 129.0,
    originalPrice: 159.0,
    discountPercent: 19,
    rating: 4.9,
    reviewsCount: 88,
    image: "/images/prod-keyboard.jpg",
    isFlashSale: false,
    badge: "Rapid Trigger",
    stock: 14,
    shortDesc:
      "Switches magnéticos Hall Effect con punto de actuación ajustable desde 0.1 mm hasta 4.0 mm para respuesta instantánea.",
    specs: [
      { label: "Formato", value: "65% (68 teclas)" },
      { label: "Switches", value: "Magnéticos Hall Effect" },
      { label: "Polling Rate", value: "8000 Hz por cable" },
      { label: "Actuación", value: "0.1 mm – 4.0 mm configurable" },
    ],
  },
];
