"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Game } from "@/types/game";
import AddGameForm from "@/components/AddGameForm";

type Msg = { type: "ok" | "error"; text: string } | null;

export default function AdminPanel({ games }: { games: Game[] }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<Msg>(null);
  const [busy, setBusy] = useState<string | null>(null);

  async function call(id: string, init: RequestInit, url = "/api/games") {
    setBusy(id);
    setMsg(null);
    try {
      const res = await fetch(url, { ...init, headers: { "Content-Type": "application/json", "x-admin-password": password } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "فشلت العملية");
      setMsg({ type: "ok", text: "تم بنجاح." });
      router.refresh();
    } catch (e) {
      setMsg({ type: "error", text: e instanceof Error ? e.message : "حدث خطأ" });
    } finally {
      setBusy(null);
    }
  }

  function toggleFeatured(g: Game) {
    call(g.id, { method: "PATCH", body: JSON.stringify({ id: g.id, featured: !g.featured }) });
  }

  function remove(g: Game) {
    if (!window.confirm(`حذف «${g.title}» نهائياً؟`)) return;
    call(g.id, { method: "DELETE" }, `/api/games?id=${encodeURIComponent(g.id)}`);
  }

  return (
    <div className="space-y-10">
      <div className="rounded-3xl border border-white/10 bg-panel/60 p-6">
        <label htmlFor="admin-pass" className="mb-2 block text-sm font-bold text-slate-300">كلمة مرور المدير</label>
        <input
          id="admin-pass"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="تُستخدم لكل العمليات أدناه"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-violet-400/60"
        />
        <p className="mt-2 text-xs text-slate-500">لا تُحفظ الكلمة في المتصفح، وتُرسل فقط مع كل طلب.</p>
      </div>

      {msg && (
        <p role="status" className={`rounded-xl px-4 py-3 text-sm ${msg.type === "ok" ? "bg-emerald-500/10 text-emerald-300" : "bg-rose-500/10 text-rose-300"}`}>
          {msg.text}
        </p>
      )}

      <section>
        <h2 className="mb-4 text-xl font-black">إضافة لعبة</h2>
        <AddGameForm password={password} onDone={(m) => { setMsg(m); if (m.type === "ok") router.refresh(); }} />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-black">إدارة الألعاب ({games.length})</h2>
        {games.length === 0 ? (
          <p className="rounded-2xl border border-white/10 p-6 text-sm text-slate-400">
            لا توجد ألعاب في قاعدة البيانات بعد، لذلك يعرض المتجر بيانات تجريبية. أضف أول لعبة لتختفي.
          </p>
        ) : (
          <ul className="space-y-3">
            {games.map((g) => (
              <li key={g.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-panel/60 p-4">
                <div className="min-w-0">
                  <p className="truncate font-black">{g.title} <span className="text-xs font-semibold text-cyan-300">v{g.version}</span></p>
                  <p className="text-xs text-slate-500">{g.category} · ⬇ {g.downloads.toLocaleString("ar-DZ")}</p>
                </div>
                <div className="flex gap-2 text-xs font-bold">
                  <button
                    disabled={busy === g.id || !password}
                    onClick={() => toggleFeatured(g)}
                    className={`rounded-full px-4 py-2 transition disabled:opacity-40 ${g.featured ? "bg-violet-500 text-white" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}
                  >
                    {g.featured ? "★ مميزة" : "☆ تمييز"}
                  </button>
                  <button
                    disabled={busy === g.id || !password}
                    onClick={() => remove(g)}
                    className="rounded-full bg-rose-500/10 px-4 py-2 text-rose-300 transition hover:bg-rose-500/20 disabled:opacity-40"
                  >
                    حذف
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
