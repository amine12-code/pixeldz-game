import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-32 text-center">
      <p className="text-6xl font-black text-gradient">404</p>
      <h1 className="mt-4 text-2xl font-black">الصفحة غير موجودة</h1>
      <p className="mt-2 text-slate-400">ربما حُذفت اللعبة أو تغيّر الرابط.</p>
      <Link href="/games" className="mt-8 inline-block rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-400 px-6 py-3 text-sm font-black text-ink">
        تصفح الألعاب
      </Link>
    </section>
  );
}
