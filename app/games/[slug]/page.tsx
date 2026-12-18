import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getGame, getGames } from "@/lib/games";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const games = await getGames();
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const game = await getGame(slug);
  if (!game) return { title: "لعبة غير موجودة — PixelDZ" };
  return {
    title: `${game.title} — PixelDZ`,
    description: game.description.slice(0, 160),
    openGraph: { title: game.title, description: game.description.slice(0, 160), images: [game.cover], type: "website" },
  };
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = await getGame(slug);
  if (!game) notFound();

  return (
    <section className="mx-auto max-w-5xl px-5 py-12">
      <Link href="/games" className="text-sm font-bold text-slate-400 hover:text-white">← رجوع للألعاب</Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
            <img src={game.cover} alt={game.title} decoding="async" className="aspect-video w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-violet-500/15 px-4 py-2 text-xs font-bold text-violet-200">{game.category}</span>
            <span className="rounded-full bg-white/5 px-4 py-2 text-xs font-bold text-slate-300">{game.android}</span>
            <span className="rounded-full bg-white/5 px-4 py-2 text-xs font-bold text-slate-300">{game.size}</span>
          </div>

          <h1 className="mt-5 text-4xl font-black">{game.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-400">{game.description}</p>

          <div className="mt-10">
            <h2 className="text-xl font-black">طريقة التثبيت</h2>
            <ol className="mt-3 list-decimal space-y-2 pr-5 leading-relaxed text-slate-400">
              <li>اضغط «تحميل APK» وانتظر انتهاء التنزيل.</li>
              <li>افتح الملف، ووافق على «التثبيت من مصادر غير معروفة» إن طلب الهاتف ذلك.</li>
              <li>اضغط «تثبيت» ثم افتح اللعبة.</li>
            </ol>
            <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm leading-relaxed text-amber-100/80">
              ثبّت الألعاب من مطوّرين تثق بهم فقط. ملفات APK من خارج المتجر الرسمي لا يفحصها Google Play.
            </p>
          </div>
        </div>

        <aside className="h-fit rounded-[2rem] border border-white/10 bg-panel/80 p-6 lg:sticky lg:top-24">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">الإصدار</span>
            <span className="rounded-lg bg-cyan-400/10 px-3 py-1 text-sm font-black text-cyan-300">v{game.version}</span>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-slate-400">التنزيلات</span>
            <span className="font-bold">⬇ {game.downloads.toLocaleString("ar-DZ")}</span>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-slate-400">الحجم</span>
            <span className="font-bold">{game.size}</span>
          </div>

          <a
            href={`/api/download/${game.slug}`}
            rel="nofollow"
            className="mt-7 block rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-400 px-5 py-4 text-center text-sm font-black text-ink transition hover:scale-[1.02]"
          >
            تحميل APK
          </a>
          <p className="mt-3 text-center text-[11px] leading-relaxed text-slate-500">
            قد يطلب أندرويد السماح بتثبيت التطبيقات من هذا المصدر.
          </p>
        </aside>
      </div>
    </section>
  );
}
