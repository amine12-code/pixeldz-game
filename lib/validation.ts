// تحقق يدوي من المدخلات (بدون مكتبات إضافية)

export const CATEGORIES = ["أكشن", "مغامرات", "ألغاز", "سباق", "محاكاة", "رياضة"] as const;

export type GameInput = {
  title: string;
  slug: string;
  description: string;
  category: string;
  version: string;
  file_size: string | null;
  android_min: string;
  apk_url: string;
  cover_url: string | null;
  accent: string;
  featured?: boolean;
};

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VERSION_RE = /^\d+(?:\.\d+){0,3}(?:[-+][0-9A-Za-z.-]+)?$/;
const COLOR_RE = /^#[0-9a-fA-F]{6}$/;
// https://github.com/<user>/<repo>/releases/download/<tag>/<file>.apk
const APK_RE = /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/releases\/download\/[^/\s]+\/[^/\s]+\.apk$/i;

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

export function isSafeCoverUrl(url: string): boolean {
  if (url.startsWith("/covers/")) return !url.includes("..");
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
}

/** يتحقق من جسم الطلب ويعيد بيانات نظيفة أو رسالة خطأ. partial=true للتعديل. */
export function validateGame(
  body: unknown,
  partial = false
): { ok: true; data: Partial<GameInput> } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "طلب غير صالح" };
  const b = body as Record<string, unknown>;
  const out: Partial<GameInput> = {};

  const has = (k: string) => b[k] !== undefined;
  const need = (k: string) => !partial || has(k);

  if (need("title")) {
    const t = str(b.title);
    if (t.length < 2 || t.length > 80) return { ok: false, error: "اسم اللعبة يجب أن يكون بين 2 و80 حرفاً" };
    out.title = t;
  }
  if (need("slug")) {
    const s = str(b.slug).toLowerCase();
    if (!SLUG_RE.test(s) || s.length > 60) return { ok: false, error: "المعرف: حروف إنجليزية صغيرة وأرقام وشرطات فقط (مثال: my-game)" };
    out.slug = s;
  }
  if (need("description")) {
    const d = str(b.description);
    if (d.length < 10 || d.length > 2000) return { ok: false, error: "الوصف يجب أن يكون بين 10 و2000 حرف" };
    out.description = d;
  }
  if (need("version")) {
    const v = str(b.version);
    if (!VERSION_RE.test(v)) return { ok: false, error: "صيغة الإصدار غير صحيحة (مثال: 1.0.0)" };
    out.version = v;
  }
  if (need("apk_url")) {
    const u = str(b.apk_url);
    if (!APK_RE.test(u)) return { ok: false, error: "رابط APK يجب أن يكون رابط GitHub Releases ينتهي بـ .apk" };
    out.apk_url = u;
  }
  if (has("category") || !partial) {
    const c = str(b.category) || "أكشن";
    if (!(CATEGORIES as readonly string[]).includes(c)) return { ok: false, error: "تصنيف غير معروف" };
    out.category = c;
  }
  if (has("file_size") || !partial) {
    const f = str(b.file_size);
    if (f.length > 20) return { ok: false, error: "الحجم طويل جداً" };
    out.file_size = f || null;
  }
  if (has("android_min") || !partial) {
    const a = str(b.android_min) || "Android 8+";
    if (a.length > 20) return { ok: false, error: "قيمة إصدار أندرويد طويلة جداً" };
    out.android_min = a;
  }
  if (has("cover_url") || !partial) {
    const c = str(b.cover_url);
    if (c && (!isSafeCoverUrl(c) || c.length > 500)) return { ok: false, error: "رابط الغلاف يجب أن يكون https أو مساراً داخل /covers/" };
    out.cover_url = c || null;
  }
  if (has("accent") || !partial) {
    const a = str(b.accent) || "#8b5cf6";
    if (!COLOR_RE.test(a)) return { ok: false, error: "اللون يجب أن يكون بصيغة #RRGGBB" };
    out.accent = a;
  }
  if (has("featured")) {
    if (typeof b.featured !== "boolean") return { ok: false, error: "قيمة featured غير صالحة" };
    out.featured = b.featured;
  }
  return { ok: true, data: out };
}
