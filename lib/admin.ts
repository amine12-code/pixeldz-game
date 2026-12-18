import { createHash, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// تحديد محاولات الدخول الفاشلة لكل IP (في الذاكرة؛ كافٍ لمثيل واحد، ويُنصح بـ Upstash عند التوسع)
const attempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

function clientIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
}

function safeEqual(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

/** يعيد استجابة خطأ إن فشل التحقق، وإلا null */
export function authenticate(request: Request): NextResponse | null {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || expected === "change-me-now") {
    return NextResponse.json({ error: "غيّر ADMIN_PASSWORD في متغيرات البيئة أولاً" }, { status: 503 });
  }

  const ip = clientIp(request);
  const now = Date.now();
  const rec = attempts.get(ip);
  if (rec && rec.resetAt > now && rec.count >= MAX_ATTEMPTS) {
    const retry = Math.ceil((rec.resetAt - now) / 1000);
    return NextResponse.json(
      { error: "محاولات كثيرة. حاول لاحقاً." },
      { status: 429, headers: { "Retry-After": String(retry) } }
    );
  }

  const given = request.headers.get("x-admin-password") ?? "";
  if (!safeEqual(given, expected)) {
    const next = rec && rec.resetAt > now ? rec : { count: 0, resetAt: now + WINDOW_MS };
    next.count += 1;
    attempts.set(ip, next);
    return NextResponse.json({ error: "كلمة المرور غير صحيحة" }, { status: 401 });
  }
  attempts.delete(ip);
  return null;
}

export function adminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
