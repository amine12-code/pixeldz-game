import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 text-lg font-black text-ink shadow-glow">
            P
          </span>
          <span className="text-lg font-black tracking-tight">
            Pixel<span className="text-violet-400">DZ</span>
          </span>
        </Link>
        <nav className="flex items-center gap-2 text-sm font-semibold text-slate-300">
          <Link href="/games" className="rounded-full px-4 py-2 transition hover:bg-white/5 hover:text-white">
            الألعاب
          </Link>
          <Link href="/dashboard" className="rounded-full border border-white/10 px-4 py-2 transition hover:border-violet-400/60 hover:text-white">
            لوحة المطور
          </Link>
        </nav>
      </div>
    </header>
  );
}
