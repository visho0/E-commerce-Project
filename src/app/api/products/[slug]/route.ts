import { type NextRequest, NextResponse } from "next/server";
import { getProductBySlug } from "@/lib/storefront-queries";

export async function GET(
  _request: NextRequest,
  context: RouteContext<"/api/products/[slug]">
) {
  try {
    const { slug } = await context.params;
    const product = await getProductBySlug(slug);

    if (!product) {
      return NextResponse.json(
        { error: "Producto no encontrado." },
        { status: 404 }
      );
    }

    return NextResponse.json({ product });
  } catch (error) {
    console.error("[API /products/[slug]] Error:", error);
    return NextResponse.json(
      { error: "No se pudo consultar el producto." },
      { status: 500 }
    );
  }
}
