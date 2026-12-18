import AdminPanel from "@/components/AdminPanel";
import { getDbGames } from "@/lib/games";

export const metadata = { title: "لوحة المطور — PixelDZ", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const games = await getDbGames();
  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">لوحة المطور</p>
      <h1 className="mt-2 text-4xl font-black">أضف لعبة جديدة</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">
        ارفع ملف APK أولاً على GitHub Releases، ثم الصق رابط التحميل هنا. سيتم حفظ بيانات اللعبة في Supabase وعرضها في المتجر.
      </p>

      <div className="mt-8 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5 text-sm leading-relaxed text-amber-100/80">
        <strong className="text-amber-200">قبل البدء:</strong> أنشئ مشروع Supabase، نفّذ ملف <code className="rounded bg-black/30 px-1">supabase/schema.sql</code>، وأضف المتغيرات في <code className="rounded bg-black/30 px-1">.env.local</code>. كلمة المرور هي قيمة <code className="rounded bg-black/30 px-1">ADMIN_PASSWORD</code> (يجب تغييرها عن القيمة الافتراضية).
      </div>

      <div className="mt-8">
        <AdminPanel games={games} />
      </div>
    </section>
  );
}
