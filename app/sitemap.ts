import type { MetadataRoute } from "next";
import { getGames } from "@/lib/games";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const games = await getGames();
  return [
    { url: base, changeFrequency: "daily", priority: 1 },
    { url: `${base}/games`, changeFrequency: "daily", priority: 0.9 },
    ...games.map((g) => ({ url: `${base}/games/${g.slug}`, changeFrequency: "weekly" as const, priority: 0.7 })),
  ];
}
