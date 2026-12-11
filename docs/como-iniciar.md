# Cómo iniciar el proyecto (TechVive)

Guía paso a paso para levantar la aplicación **TechVive** (`techvive-app`) en un entorno local.

---

## 1. Prerrequisitos

Asegúrate de tener instalado:

- **Node.js** (v20 o superior recomendado) y **npm**.
- **Docker** y **Docker Compose** (para levantar PostgreSQL fácilmente), o una instancia local de **PostgreSQL >= 15**.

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

Edita `.env` y ajusta `DATABASE_URL`. Si vas a usar el contenedor definido en `docker-compose.yml` con sus valores por defecto, la cadena de conexión es:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/techvive"
```

---

## 4. Levantar la base de datos (PostgreSQL)

Inicia el contenedor de PostgreSQL en segundo plano:

```bash
docker compose up -d
```

Puedes verificar que esté saludable con:

```bash
docker compose ps
```

*(Si ya tienes un PostgreSQL local >= 15 corriendo, puedes omitir este paso y usar tu propia `DATABASE_URL` en `.env`.)*

---

## 5. Preparar Prisma ORM y las tablas

Genera/actualiza el contrato de datos (`src/prisma/contract.json` y `src/prisma/contract.d.ts`):

```bash
npm run contract:emit
```

Inicializa las tablas en la base de datos:

```bash
npx prisma db init
```

*(Opcional)* Verifica el estado de las migraciones:

```bash
npx prisma migration status
```

---

## 6. Iniciar la página en modo desarrollo

```bash
npm run dev
```

Abre tu navegador en [http://localhost:3000](http://localhost:3000).

Los cambios en el código se recargan automáticamente.

---

## Arranque rápido (uso diario)

Si ya instalaste dependencias, configuraste `.env` e inicializaste la base de datos anteriormente, solo necesitas:

```bash
docker compose up -d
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
| `npx prisma migration status` | Muestra el estado de las migraciones |
| `docker compose down` | Detiene y elimina el contenedor de PostgreSQL |
