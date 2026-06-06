import { getSession } from "@/lib/auth-jwt";
import { getPortfolio } from "@/actions/portfolio";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getSession();
  const portfolio = await getPortfolio();

  return (
    <div className="max-w-5xl">
      <header className="mb-24">
        <span className="text-[11px] uppercase tracking-[0.5em] text-stone-400 mb-6 block font-bold">Studio Dashboard</span>
        <h1 className="font-display text-8xl font-bold text-black mb-6 tracking-tighter leading-[0.85]">
          Welcome back,<br />
          <span className="italic font-light">{(session as any)?.name?.split(" ")[0] ?? "Designer"}</span>
        </h1>
        <div className="h-1 w-24 bg-black"></div>
      </header>

      {!portfolio ? (
        <div className="bg-white border-4 border-black p-20 text-center">
          <p className="font-display text-4xl text-black mb-6 font-bold tracking-tight">Your digital studio is empty.</p>
          <p className="text-lg text-stone-500 mb-12 font-light max-w-md mx-auto">Build your professional presence and start curating your finest architectural works today.</p>
          <Link
            href="/dashboard/profile"
            className="inline-flex bg-black text-white text-[11px] uppercase tracking-[0.4em] px-16 py-6 hover:bg-stone-800 transition-all font-bold"
          >
            Initialize Studio
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-8 bg-black p-16 text-white group cursor-default">
            <p className="text-[10px] uppercase tracking-[0.4em] text-stone-500 mb-8 font-bold">Live Portfolio</p>
            <h2 className="font-display text-6xl font-bold mb-10 tracking-tighter leading-none transition-all duration-700">{portfolio.studioName}</h2>
            <div className="flex items-center gap-10">
              <a
                href={`/p/${portfolio.slug}`}
                target="_blank"
                className="text-[11px] uppercase tracking-[0.3em] text-white border-b-2 border-white pb-2 hover:text-stone-300 hover:border-stone-300 transition-all"
              >
                Launch public gallery
              </a>
              <span className="text-[10px] text-stone-500 uppercase tracking-widest">Slug: {portfolio.slug}</span>
            </div>
          </div>

          <div className="col-span-4 flex flex-col gap-10">
            <div className="bg-white border-2 border-black p-10 flex-1">
              <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400 mb-6 font-bold">Exhibition Count</p>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-7xl font-bold text-black">{portfolio.projects?.length ?? 0}</span>
                <span className="text-stone-300 font-display text-3xl font-light">/ 03</span>
              </div>
            </div>
            <Link
              href="/dashboard/projects"
              className="bg-white border-2 border-black p-10 flex items-center justify-between hover:bg-stone-50 transition-all group"
            >
              <span className="text-[11px] uppercase tracking-[0.3em] text-black font-bold">Manage Gallery</span>
              <span className="text-2xl text-black group-hover:translate-x-2 transition-all">→</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}