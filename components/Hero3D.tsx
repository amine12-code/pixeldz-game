"use client";

import Link from "next/link";
import { useRef, useState } from "react";

export default function Hero3D({ gamesCount = 0, downloads = 0 }: { gamesCount?: number; downloads?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -10, y: x * 12 });
  }

  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-16 sm:pt-24">
      <div className="absolute inset-x-0 top-0 h-[34rem] grid-floor opacity-40" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div className="text-center lg:text-right">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-xs font-bold text-violet-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
            ألعاب أندرويد مجانية
          </span>
          <h1 className="mt-6 text-4xl font-black leading-[1.15] tracking-tight sm:text-6xl">
            حمّل ألعاباً <span className="text-gradient">تصنعها</span> بنفسك.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-400 lg:mx-0">
            متجر ألعاب أندرويد بتصميم شبابي وتأثيرات ثلاثية الأبعاد. اكتشف الألعاب، حمّل ملف APK مباشرة، وتابع الإصدارات الجديدة.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link href="/games" className="rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-400 px-7 py-4 text-sm font-black text-ink transition hover:scale-[1.03]">
              استكشف الألعاب
            </Link>
            <Link href="/dashboard" className="rounded-2xl border border-white/10 px-7 py-4 text-sm font-bold text-white transition hover:border-violet-400/50 hover:bg-white/5">
              انشر لعبتك
            </Link>
          </div>
          <div className="mt-10 flex justify-center gap-8 text-sm lg:justify-start">
            <div><p className="text-2xl font-black">{gamesCount.toLocaleString("ar-DZ")}</p><p className="text-slate-500">ألعاب</p></div>
            <div><p className="text-2xl font-black">{downloads.toLocaleString("ar-DZ")}</p><p className="text-slate-500">تنزيل</p></div>
            <div><p className="text-2xl font-black">100%</p><p className="text-slate-500">مجاني</p></div>
          </div>
        </div>

        <div
          ref={ref}
          onMouseMove={onMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="relative mx-auto h-[380px] w-full max-w-md [perspective:1200px]"
        >
          <div
            className="relative h-full w-full transition-transform duration-300 [transform-style:preserve-3d]"
            style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
          >
            <div className="absolute left-8 top-16 w-52 rotate-[-8deg] rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600 to-fuchsia-500 p-5 shadow-2xl float-slow [transform:translateZ(70px)]">
              <div className="h-40 rounded-2xl bg-black/20 p-4">
                <p className="text-xs font-bold text-white/70">NEBULA RUSH</p>
                <p className="mt-2 text-3xl font-black">🚀</p>
              </div>
              <p className="mt-4 font-black">Nebula Rush</p>
              <p className="text-xs text-white/70">سباق فضائي</p>
            </div>
            <div className="absolute bottom-8 right-8 w-52 rotate-[7deg] rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500 to-blue-600 p-5 shadow-2xl float-slower [transform:translateZ(110px)]">
              <div className="h-40 rounded-2xl bg-black/20 p-4">
                <p className="text-xs font-bold text-white/70">CYBER BLOCKS</p>
                <p className="mt-2 text-3xl font-black">🧩</p>
              </div>
              <p className="mt-4 font-black">Cyber Blocks</p>
              <p className="text-xs text-white/70">ألغاز</p>
            </div>
            <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/25 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
