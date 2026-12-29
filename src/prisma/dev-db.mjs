import { startPrismaDevServer } from "@prisma/dev";

const DATABASE_PORT = Number(process.env.TECHVIVE_PG_PORT ?? 51214);
const SERVER_NAME = process.env.TECHVIVE_PG_NAME ?? "techvive";

async function main() {
  const server = await startPrismaDevServer({
    name: SERVER_NAME,
    databasePort: DATABASE_PORT,
    persistenceMode: "stateful",
  });

  const url = server.database.connectionString;
  console.log(`[TechVive PG] PostgreSQL local (sin Docker) escuchando en: ${url}`);

  let closing = false;
  const shutdown = async (signal) => {
    if (closing) return;
    closing = true;
    console.log(`\n[TechVive PG] Cerrando servidor (${signal})...`);
    await server.close();
    process.exit(0);
  };

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
}

main().catch((err) => {
  console.error("[TechVive PG] Error al iniciar servidor PostgreSQL local:", err);
  process.exit(1);
});
