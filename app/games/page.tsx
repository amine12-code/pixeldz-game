import GameExplorer from "@/components/GameExplorer";
import { getGames } from "@/lib/games";

export const metadata = { title: "كل الألعاب — PixelDZ" };

export const revalidate = 60;

export default async function GamesPage() {
  const games = await getGames();
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">المكتبة</p>
      <h1 className="mt-2 text-4xl font-black">كل الألعاب</h1>
      <p className="mt-3 max-w-xl text-slate-400">تصفح، ابحث، وحمّل لعبتك المفضلة مباشرة بصيغة APK.</p>
      <div className="mt-10">
        <GameExplorer games={games} />
      </div>
    </section>
  );
}
