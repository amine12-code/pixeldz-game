"use client";

import { useState } from "react";
import { CATEGORIES } from "@/lib/validation";

const initial = {
  title: "",
  slug: "",
  description: "",
  category: "أكشن",
  version: "1.0.0",
  file_size: "",
  android_min: "Android 8+",
  apk_url: "",
  cover_url: "",
  accent: "#8b5cf6",
};

type Props = { password: string; onDone: (m: { type: "ok" | "error"; text: string }) => void };

export default function AddGameForm({ password, onDone }: Props) {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);

  function update(field: keyof typeof initial, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/games", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-password": password },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "فشل الحفظ");
      onDone({ type: "ok", text: "تمت إضافة اللعبة بنجاح." });
      setForm(initial);
    } catch (error) {
      onDone({ type: "error", text: error instanceof Error ? error.message : "حدث خطأ" });
    } finally {
      setLoading(false);
    }
  }

  const inputClass = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-violet-400/60";

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-3xl border border-white/10 bg-panel/60 p-6 sm:grid-cols-2">
      <input required placeholder="اسم اللعبة" value={form.title} onChange={(e) => update("title", e.target.value)} className={inputClass} />
      <input required dir="ltr" pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="المعرف (مثال: my-game)" value={form.slug} onChange={(e) => update("slug", e.target.value.toLowerCase())} className={inputClass} />
      <input required placeholder="رابط APK من GitHub Releases (…/releases/download/v1.0.0/game.apk)" value={form.apk_url} onChange={(e) => update("apk_url", e.target.value)} className={`${inputClass} sm:col-span-2`} />
      <input placeholder="رابط صورة الغلاف (اختياري)" value={form.cover_url} onChange={(e) => update("cover_url", e.target.value)} className={`${inputClass} sm:col-span-2`} />
      <textarea required placeholder="وصف اللعبة" value={form.description} onChange={(e) => update("description", e.target.value)} rows={4} className={`${inputClass} sm:col-span-2`} />
      <select value={form.category} onChange={(e) => update("category", e.target.value)} className={inputClass}>
        {CATEGORIES.map((c) => <option key={c} value={c} className="bg-panel">{c}</option>)}
      </select>
      <input required placeholder="الإصدار (1.0.0)" value={form.version} onChange={(e) => update("version", e.target.value)} className={inputClass} />
      <input placeholder="الحجم (مثال: 45 MB)" value={form.file_size} onChange={(e) => update("file_size", e.target.value)} className={inputClass} />
      <label className="flex items-center gap-3 text-sm text-slate-400"><span>لون اللعبة</span><input type="color" value={form.accent} onChange={(e) => update("accent", e.target.value)} className="h-10 w-16 cursor-pointer rounded-lg border border-white/10 bg-transparent" /></label>
      <input placeholder="أقل إصدار أندرويد" value={form.android_min} onChange={(e) => update("android_min", e.target.value)} className={inputClass} />

      <button disabled={loading || !password} className="rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-400 px-6 py-4 text-sm font-black text-ink transition hover:opacity-90 disabled:opacity-50 sm:col-span-2">
        {loading ? "جارٍ الحفظ..." : password ? "نشر اللعبة" : "أدخل كلمة المرور أولاً"}
      </button>

    </form>
  );
}
