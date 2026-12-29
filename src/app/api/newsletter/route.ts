import { type NextRequest, NextResponse } from "next/server";
import { db } from "@/prisma/db";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as
      | { email?: unknown }
      | null;

    const email =
      typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!email || !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Ingresa un correo electrónico válido." },
        { status: 400 }
      );
    }

    const existing = await db.orm.public.NewsletterSubscription.where({
      email,
    }).first();

    if (existing) {
      if (!existing.isActive) {
        await db.orm.public.NewsletterSubscription.where({
          id: existing.id,
        }).update({ isActive: true });
      }
      return NextResponse.json({
        ok: true,
        alreadySubscribed: existing.isActive,
        message: existing.isActive
          ? "Este correo ya está suscrito a nuestras alertas."
          : "Suscripción reactivada en TechVive.",
      });
    }

    await db.orm.public.NewsletterSubscription.create({
      email,
      isActive: true,
    });

    return NextResponse.json(
      {
        ok: true,
        alreadySubscribed: false,
        message: "¡Listo! Te avisaremos de reposiciones y ofertas flash.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[API /newsletter] Error:", error);
    return NextResponse.json(
      { error: "No pudimos registrar tu suscripción." },
      { status: 500 }
    );
  }
}
