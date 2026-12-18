import Link from "next/link";
import Hero3D from "@/components/Hero3D";
import GameCard from "@/components/GameCard";
import { getGames } from "@/lib/games";

export const revalidate = 60;

export default async function HomePage() {
  const games = await getGames();
  const featured = games.filter((game) => game.featured).slice(0, 3);
  const totalDownloads = games.reduce((sum, g) => sum + g.downloads, 0);

  return (
    <div>
      <Hero3D gamesCount={games.length} downloads={totalDownloads} />
      <section className="mx-auto max-w-6xl px-5">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">مختارة لك</p>
            <h2 className="mt-2 text-3xl font-black">ألعاب مميزة</h2>
          </div>
          <Link href="/games" className="text-sm font-bold text-cyan-300 hover:text-cyan-200">
            عرض الكل ←
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(featured.length ? featured : games.slice(0, 3)).map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5">
        <div className="glass relative overflow-hidden rounded-[2rem] p-8 sm:p-14">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">للمطورين</p>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">انشر لعبتك مجاناً</h2>
              <p className="mt-4 leading-relaxed text-slate-400">
                ارفع ملف APK على GitHub Releases، أضف بيانات اللعبة من لوحة التحكم، وستظهر مباشرة في المتجر.
              </p>
              <Link href="/dashboard" className="mt-7 inline-block rounded-2xl bg-white px-6 py-3 text-sm font-black text-ink transition hover:bg-violet-200">
                ابدأ النشر
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                "بدون بطاقة دفع",
                "استضافة APK مجانية",
                "تحديثات بإصدارات",
                "تصميم متجاوب",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-black/20 p-4 font-bold text-slate-200">
                  <span className="ml-2 text-cyan-300">✓</span>{item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
