import { createClient } from "@supabase/supabase-js";
import type { Game } from "@/types/game";
import { sampleGames } from "@/lib/sample-games";

type GameRow = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  cover_url: string | null;
  version: string;
  file_size: string | null;
  android_min: string | null;
  downloads_count: number | null;
  apk_url: string;
  accent: string | null;
  featured: boolean | null;
};

function mapRow(row: GameRow): Game {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    category: row.category,
    cover: row.cover_url || "/covers/nebula.svg",
    version: row.version,
    size: row.file_size || "—",
    android: row.android_min || "Android 8+",
    downloads: row.downloads_count || 0,
    apkUrl: row.apk_url,
    accent: row.accent || "#8b5cf6",
    featured: row.featured || false,
  };
}

export async function getGames(): Promise<Game[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return sampleGames;

  try {
    const supabase = createClient(url, key);
    const { data, error } = await supabase
      .from("games")
      .select("*")
      .order("created_at", { ascending: false });
    if (error || !data || data.length === 0) return sampleGames;
    return (data as GameRow[]).map(mapRow);
  } catch {
    return sampleGames;
  }
}

export async function getGame(slug: string): Promise<Game | undefined> {
  const games = await getGames();
  return games.find((game) => game.slug === slug);
}

/** ألعاب قاعدة البيانات الحقيقية فقط (بدون البيانات التجريبية) — تستخدمها لوحة الإدارة */
export async function getDbGames(): Promise<Game[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  try {
    const supabase = createClient(url, key);
    const { data, error } = await supabase.from("games").select("*").order("created_at", { ascending: false });
    if (error || !data) return [];
    return (data as GameRow[]).map(mapRow);
  } catch {
    return [];
  }
}

export function formatNumber(n: number): string {
  return n.toLocaleString("ar-DZ");
}
