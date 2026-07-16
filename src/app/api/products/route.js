import { fetchProducts } from "../../../../lib/data-layer";
import { NextResponse } from "next/server";

// Força a execução dinâmica (sem cache do Next)
export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    const searchParams = request.nextUrl.searchParams;

    // Extrair Parâmetros

    const limit = parseInt(searchParams.get("limit") || 6);
    const featured = searchParams.get("featured") === "true";

    const products = await fetchProducts({ limit, featuredOnly: featured });

    return NextResponse.json(products, {
      headers: {
        "Cache-Control": "no-store", // browser/CDN (só pra lembrar)
      },
    });
  } catch (error) {
    console.error("Erro na API de produtos:", error);

    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 },
    );
  }
}
