import { getTopTen, isRegion } from "@/lib/catalog";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const regionRaw = searchParams.get("region") ?? undefined;

  let items = getTopTen();
  if (isRegion(regionRaw)) {
    items = items.filter((item) => item.region === regionRaw).slice(0, 10);
  }

  return Response.json({
    count: items.length,
    items,
  });
}
