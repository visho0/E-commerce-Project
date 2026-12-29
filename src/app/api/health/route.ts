import { NextResponse } from "next/server";
import { connection } from "next/server";
import { db } from "@/prisma/db";

export async function GET() {
  await connection();

  try {
    const categories = await db.orm.public.Category.select("id")
      .limit(1)
      .all();

    return NextResponse.json({
      ok: true,
      database: "postgresql",
      seeded: categories.length > 0,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[API /health] Database error:", error);
    return NextResponse.json(
      {
        ok: false,
        database: "unreachable",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
