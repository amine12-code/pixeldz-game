import Link from "next/link";
import type { Game } from "@/types/game";

export default function GameCard({ game }: { game: Game }) {
  return (
    <Link href={`/games/${game.slug}`} className="group block">
      <article className="card-3d overflow-hidden rounded-3xl border border-white/10 bg-panel/80">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img src={game.cover} alt={game.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <span className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[11px] font-bold backdrop-blur">
            {game.category}
          </span>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-black">{game.title}</h3>
            <span className="rounded-lg bg-white/5 px-2 py-1 text-[11px] font-bold text-slate-400">{game.size}</span>
          </div>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">{game.description}</p>
          <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
            <span>⬇ {game.downloads.toLocaleString("ar-DZ")} تنزيل</span>
            <span className="font-bold text-cyan-300">v{game.version}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
