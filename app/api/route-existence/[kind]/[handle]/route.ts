import { getCollection } from "@/lib/collections/server";
import { getProduct } from "@/lib/product/server";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ handle: string; kind: string }> },
) {
  const { handle, kind } = await params;
  if (kind !== "products" && kind !== "collections") return new Response(null, { status: 400 });

  const item = kind === "products" ? await getProduct({ handle }) : await getCollection({ handle });
  return new Response(null, {
    headers: { "Cache-Control": "no-store", "X-Route-Existence": "1" },
    status: item ? 204 : 404,
  });
}
