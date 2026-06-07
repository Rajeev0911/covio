import { getSession } from "@/lib/auth-jwt";
import { getPortfolio } from "@/actions/portfolio";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getSession();
  const portfolio = await getPortfolio();

  return (
    <div className="max-w-5xl">
      <header className="mb-20">
        <span className="text-[11px] uppercase tracking-[0.5em] text-slate-400 mb-6 block font-bold">My Dashboard</span>
        <h1 className="font-display text-8xl font-bold text-slate-800 mb-6 tracking-tighter leading-[0.85]">
          Welcome back,<br />
          <span className="text-slate-400 italic font-light">{(session as any)?.name?.split(" ")[0] ?? "User"}</span>
        </h1>
        <div className="h-1 w-20 bg-slate-200 rounded-full"></div>
      </header>

      {!portfolio ? (
        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-20 text-center shadow-sm">
          <p className="font-display text-5xl text-slate-800 mb-6 font-bold tracking-tight">You haven't set up your site yet.</p>
          <p className="text-lg text-slate-400 mb-12 font-light max-w-md mx-auto">Create your profile and add your first project to get started.</p>
          <Link
            href="/dashboard/profile"
            className="smooth-button"
          >
            Create My Profile
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-8 bg-slate-800 rounded-[2.5rem] p-16 text-white group cursor-default shadow-lg shadow-slate-200/50">
            <p className="text-[10px] uppercase tracking-[0.4em] text-slate-400 mb-8 font-bold">My Website</p>
            <h2 className="font-display text-7xl font-bold mb-10 tracking-tighter leading-none">{portfolio.studioName}</h2>
            <div className="flex items-center gap-10">
              <a
                href={`/portfolio/${portfolio.slug}`}
                target="_blank"
                className="text-[11px] uppercase tracking-[0.3em] text-white bg-white/10 backdrop-blur-md px-8 py-3 rounded-xl hover:bg-white/20 transition-all font-bold"
              >
                View My Site
              </a>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-medium opacity-60">Link: {portfolio.slug}</span>
            </div>
          </div>

          <div className="col-span-4 flex flex-col gap-8">
            <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 flex-1 shadow-sm">
              <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 mb-6 font-bold">Total Projects</p>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-8xl font-bold text-slate-800">{portfolio.projects?.length ?? 0}</span>
                <span className="text-slate-200 font-display text-4xl font-light">/ 03</span>
              </div>
            </div>
            <Link
              href="/dashboard/projects"
              className="bg-slate-100 rounded-[2rem] p-8 flex items-center justify-between hover:bg-slate-200 transition-all group text-slate-600 shadow-sm"
            >
              <span className="text-[11px] uppercase tracking-[0.3em] font-bold">Edit Projects</span>
              <span className="text-2xl group-hover:translate-x-2 transition-all">→</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}