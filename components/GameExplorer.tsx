"use client";

import { useMemo, useState } from "react";
import type { Game } from "@/types/game";
import GameCard from "@/components/GameCard";

export default function GameExplorer({ games }: { games: Game[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("الكل");
  const categories = useMemo(() => ["الكل", ...Array.from(new Set(games.map((g) => g.category)))], [games]);

  const q = query.trim().toLowerCase();
  const filtered = games.filter((game) => {
    const matchesQuery = !q || game.title.toLowerCase().includes(q) || game.description.toLowerCase().includes(q);
    const matchesCategory = category === "الكل" || game.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          aria-label="بحث"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث عن لعبة..."
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 text-sm outline-none transition placeholder:text-slate-500 focus:border-violet-400/60 sm:max-w-sm"
        />
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition ${
                category === cat ? "bg-violet-500 text-white" : "bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 rounded-3xl border border-white/10 p-12 text-center text-slate-400">
          لا توجد نتائج مطابقة. جرّب كلمة أخرى.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((game) => <GameCard key={game.id} game={game} />)}
        </div>
      )}
    </div>
  );
}
