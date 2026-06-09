import { getSession } from "@/lib/auth-jwt";
import { getPortfolio } from "@/actions/portfolio";
import { getOccupancyStats } from "@/actions/rooms";
import Link from "next/link";
import { ShareButton } from "@/components/dashboard/ShareButton";

export default async function DashboardPage() {
  const session = await getSession();
  const portfolio = await getPortfolio();
  const occupancy = portfolio ? await getOccupancyStats() : null;

  const upcomingVacancies = occupancy?.upcomingVacancies ?? [];

  function fmtDate(date: Date) {
    return new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  }

  return (
    <div className="max-w-5xl">
      <header className="mb-10 sm:mb-20">
        <span className="text-[11px] uppercase tracking-[0.5em] text-slate-400 mb-4 block font-bold">My Dashboard</span>
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-bold text-slate-800 mb-6 tracking-tighter leading-[0.85] sm:leading-[0.85]">
          Welcome back,<br />
          <span className="text-slate-400 italic font-light">{(session as any)?.name?.split(" ")[0] ?? "User"}</span>
        </h1>
        <div className="h-1 w-20 bg-slate-200 rounded-full"></div>
      </header>

      {!portfolio ? (
        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 sm:p-16 lg:p-20 text-center shadow-sm">
          <p className="font-display text-3xl sm:text-4xl md:text-5xl text-slate-800 mb-4 font-bold tracking-tight">You haven't set up your site yet.</p>
          <p className="text-sm sm:text-base md:text-lg text-slate-400 mb-8 sm:mb-12 font-light max-w-md mx-auto">Create your profile and add your first project to get started.</p>
          <Link href="/dashboard/profile" className="smooth-button inline-block text-center">
            Create My Profile
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Site Card + Projects */}
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-8 bg-slate-800 rounded-[2.5rem] p-8 sm:p-16 text-white group cursor-default shadow-lg shadow-slate-200/50">
              <p className="text-[10px] uppercase tracking-[0.4em] text-slate-450 mb-6 sm:mb-8 font-bold">My Website</p>
              <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold mb-8 sm:mb-10 tracking-tighter leading-none">{portfolio.studioName}</h2>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <div className="flex gap-4">
                  <a
                    href={`/space/${portfolio.slug}`}
                    target="_blank"
                    className="text-[11px] text-center uppercase tracking-[0.3em] text-slate-900 bg-white px-8 py-3.5 rounded-xl hover:bg-slate-100 active:scale-95 transition-all font-bold"
                  >
                    View My Site
                  </a>
                  <ShareButton slug={portfolio.slug} studioName={portfolio.studioName} />
                </div>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-medium opacity-60 text-center sm:text-left truncate">Link: {portfolio.slug}</span>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
              <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 sm:p-10 flex-1 shadow-sm flex flex-col justify-center">
                <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 mb-4 font-bold">Total Projects</p>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-7xl sm:text-8xl font-bold text-slate-800">{portfolio.projects?.length ?? 0}</span>
                  <span className="text-slate-200 font-display text-3xl sm:text-4xl font-light">/ 03</span>
                </div>
              </div>
              <Link
                href="/dashboard/projects"
                className="bg-slate-100 rounded-[2rem] p-6 sm:p-8 flex items-center justify-between hover:bg-slate-200 transition-all group text-slate-600 shadow-sm"
              >
                <span className="text-[11px] uppercase tracking-[0.3em] font-bold">Edit Projects</span>
                <span className="text-2xl group-hover:translate-x-2 transition-all">→</span>
              </Link>
            </div>
          </div>

          {/* Occupancy Section — only show if there are rooms */}
          {occupancy && occupancy.totalRooms > 0 && (
            <div className="grid grid-cols-12 gap-6">
              {/* Occupancy Rate card */}
              <div className="col-span-12 sm:col-span-4 bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm flex flex-col justify-between">
                <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-bold mb-4">Occupancy Rate</p>
                <div>
                  <div className="font-display text-7xl font-bold text-slate-800 leading-none">{occupancy.occupancyRate}<span className="text-3xl text-slate-300">%</span></div>
                  <div className="w-full bg-slate-100 rounded-full h-2 mt-5 overflow-hidden">
                    <div
                      className="h-2 rounded-full bg-emerald-500 transition-all duration-700"
                      style={{ width: `${occupancy.occupancyRate}%` }}
                    />
                  </div>
                </div>
                <div className="flex justify-between mt-4 text-[9px] uppercase tracking-widest font-bold text-slate-400">
                  <span>{occupancy.occupiedBeds} occupied</span>
                  <span>{occupancy.vacantBeds} vacant</span>
                </div>
              </div>

              {/* Bed Stats */}
              <div className="col-span-12 sm:col-span-4 flex flex-col gap-4">
                {[
                  { label: "Total Beds", value: occupancy.totalBeds, color: "text-slate-800" },
                  { label: "Occupied", value: occupancy.occupiedBeds, color: "text-emerald-600" },
                  { label: "Vacant", value: occupancy.vacantBeds, color: "text-slate-400" },
                ].map(({ label, value, color }) => (
                  <div key={label} className="bg-white border border-slate-100 rounded-[2rem] px-7 py-5 shadow-sm flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">{label}</span>
                    <span className={`font-display text-3xl font-bold ${color}`}>{value}</span>
                  </div>
                ))}
              </div>

              {/* Upcoming Vacancies */}
              <div className="col-span-12 sm:col-span-4 bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm flex flex-col">
                <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-bold mb-5">Upcoming Vacancies</p>
                {upcomingVacancies.length === 0 ? (
                  <div className="flex-1 flex items-center justify-center">
                    <p className="text-sm text-slate-300 font-medium text-center">No upcoming vacancies</p>
                  </div>
                ) : (
                  <div className="space-y-3 flex-1">
                    {upcomingVacancies.map((v, i) => (
                      <div key={i} className="flex items-center justify-between bg-amber-50 border border-amber-100 rounded-2xl px-4 py-3">
                        <div>
                          <p className="text-sm font-bold text-slate-800">{v.name}</p>
                          <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mt-0.5">Room {v.roomNumber}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[9px] uppercase tracking-widest font-black text-amber-600">Vacates</p>
                          <p className="text-xs font-bold text-slate-700 mt-0.5">{fmtDate(v.moveOutDate)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <Link href="/dashboard/property" className="mt-5 text-[9px] uppercase tracking-widest font-bold text-slate-400 hover:text-slate-800 transition-colors text-center">
                  Manage Rooms →
                </Link>
              </div>
            </div>
          )}

          {/* Prompt to set up rooms if none */}
          {occupancy && occupancy.totalRooms === 0 && (
            <Link
              href="/dashboard/property"
              className="flex items-center justify-between bg-slate-50 border border-dashed border-slate-200 rounded-[2rem] p-8 hover:bg-slate-100 transition-all group"
            >
              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mb-1">Property Management</p>
                <p className="font-display text-2xl font-bold text-slate-700">Set up your rooms & tenants</p>
              </div>
              <span className="text-2xl text-slate-300 group-hover:translate-x-2 transition-transform">→</span>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}