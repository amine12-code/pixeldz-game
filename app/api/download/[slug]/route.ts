import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { sampleGames } from "@/lib/sample-games";

export const dynamic = "force-dynamic";

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// يزيد عدّاد التنزيلات ثم يحوّل المستخدم إلى رابط APK
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!SLUG_RE.test(slug)) return NextResponse.json({ error: "غير موجود" }, { status: 404 });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  let apkUrl: string | undefined;
  let counted = false;

  if (url && key) {
    const supabase = createClient(url, key, { auth: { persistSession: false } });
    const { data } = await supabase.from("games").select("apk_url").eq("slug", slug).maybeSingle();
    apkUrl = data?.apk_url;
    // لا نعدّ التنزيل مرتين خلال ساعة من نفس المتصفح
    const already = request.headers.get("cookie")?.includes(`dl_${slug}=1`);
    if (apkUrl && !already) {
      await supabase.rpc("increment_downloads", { game_slug: slug });
      counted = true;
    }
  }
  if (!apkUrl) apkUrl = sampleGames.find((g) => g.slug === slug)?.apkUrl;
  if (!apkUrl) return NextResponse.json({ error: "غير موجود" }, { status: 404 });

  const res = NextResponse.redirect(apkUrl, 302);
  if (counted) res.cookies.set(`dl_${slug}`, "1", { maxAge: 3600, httpOnly: true, sameSite: "lax", path: "/" });
  return res;
}
