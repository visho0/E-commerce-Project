# Cómo iniciar el proyecto (TechVive)

Guía paso a paso para levantar la aplicación **TechVive** (`techvive-app`) en un entorno local.

---

## 1. Prerrequisitos

Asegúrate de tener instalado:

- **Node.js** (v20 o superior recomendado) y **npm**.
- **Sin Docker:** el proyecto incluye `@prisma/dev` (`npm run db:start`), un servidor local persistente de PostgreSQL 17.5 basado en PGlite que funciona directamente en Node.js. También puedes conectar cualquier instancia externa de **PostgreSQL >= 15** (local, Neon o Supabase) configurando `DATABASE_URL` en `.env`.

---

## 2. Instalar dependencias

Desde la raíz del proyecto:

```bash
npm install
```

---

## 3. Configurar variables de entorno

Copia el archivo de ejemplo `.env.example` a `.env`:

```bash
# Windows (PowerShell)
Copy-Item .env.example .env

# macOS / Linux / Git Bash
cp .env.example .env
```

Edita `.env` y ajusta `DATABASE_URL`. Si vas a usar el servidor local sin Docker (`npm run db:start`), la cadena por defecto es:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:51214/template1?sslmode=disable"
```

---

## 4. Levantar la base de datos (PostgreSQL sin Docker)

Inicia el servidor local de PostgreSQL en una terminal dedicada:

```bash
npm run db:start
```

*(Si ya tienes un PostgreSQL local >= 15 o en la nube corriendo, puedes omitir este paso y usar tu propia `DATABASE_URL` en `.env`.)*

---

## 5. Preparar Prisma ORM, tablas y datos iniciales

Genera/actualiza el contrato de datos (`src/prisma/contract.json` y `src/prisma/contract.d.ts`):

```bash
npm run contract:emit
```

Inicializa las tablas en la base de datos, verifica el esquema y carga el catálogo inicial (categorías, marcas, productos, ofertas flash, slides y reseñas):

```bash
npm run db:init
npm run db:verify
npm run db:seed
```

---

## 6. Iniciar la página en modo desarrollo

En otra terminal (dejando `npm run db:start` corriendo):

```bash
npm run dev
```

Abre tu navegador en [http://localhost:3000](http://localhost:3000).

Los cambios en el código se recargan automáticamente.

---

## Arranque rápido (uso diario)

Si ya instalaste dependencias, configuraste `.env` e inicializaste/poblaste la base de datos anteriormente, solo necesitas:

```bash
# Terminal 1
npm run db:start

# Terminal 2
npm run dev
```

*(En PowerShell, cada comando en una línea o separados por `;` en lugar de `&&`.)*

---

## Otros comandos útiles

| Comando | Descripción |
|---|---|
| `npm run build` | Compila la aplicación para producción |
| `npm run start` | Inicia la aplicación ya compilada (requiere `npm run build` antes) |
| `npm run lint` | Ejecuta el linter (ESLint) |
| `npm run contract:emit` | Regenera `contract.json` y `contract.d.ts` tras editar `src/prisma/contract.prisma` |
| `npm run db:start` | Inicia PostgreSQL local persistente sin Docker (`@prisma/dev`) |
| `npm run db:init` | Crea las tablas del contrato en la base de datos y la firma |
| `npm run db:seed` | Puebla categorías, marcas, productos, ofertas flash y reseñas |
| `npm run db:verify` | Verifica que el esquema en PostgreSQL coincide con el contrato |
