import { getSession } from "@/lib/auth-jwt";
import { getPortfolio } from "@/actions/portfolio";
import { getOccupancyStats } from "@/actions/rooms";
import Link from "next/link";
import { ShareButton } from "@/components/dashboard/ShareButton";
import { 
  Folder, 
  Bed, 
  UserCheck, 
  ArrowRight, 
  ExternalLink, 
  User, 
  Settings, 
  Layers, 
  Compass,
  ArrowUpRight,
  Sparkles,
  TrendingUp,
  ChevronRight
} from "lucide-react";

export default async function DashboardPage() {
  const session = await getSession();
  const portfolio = await getPortfolio();
  const occupancy = portfolio ? await getOccupancyStats() : null;
  const upcomingVacancies = occupancy?.upcomingVacancies ?? [];
  const activeTenants = occupancy?.activeTenants ?? [];

  const userName = (session as any)?.name?.split(" ")[0] ?? "there";
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  function fmtDate(date: Date | null) {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  }

  const projectCount = portfolio?.projects?.length ?? 0;
  const projectLimit = 3;

  return (
    <div className="max-w-5xl flex flex-col gap-10 pb-12 font-sans text-slate-700">

      {!portfolio ? (
        /* ── Empty State ── */
        <div className="bg-slate-50/50 rounded-[2rem] border border-dashed border-slate-200 p-10 sm:p-16 text-center shadow-xs">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-slate-200">
            <Compass className="w-8 h-8 text-slate-550" />
          </div>
          <h2 className="font-display text-3xl font-bold mb-3 tracking-tight text-slate-850">Set up your space</h2>
          <p className="text-slate-500 text-sm max-w-sm mx-auto mb-8 font-medium leading-relaxed">
            Create your profile, set up your PG/Flat, add images, and get your public listing live.
          </p>
          <Link href="/dashboard/profile" className="inline-block bg-slate-900 text-white text-[10px] uppercase tracking-widest font-bold px-8 py-4 rounded-xl hover:bg-slate-800 transition-all shadow-md hover:shadow-lg">
            Create My Profile
          </Link>
        </div>
      ) : (
        <>
          {/* 1. Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                label: "Projects",
                value: `${projectCount}`,
                sub: `of ${projectLimit} used`,
                icon: Folder,
                href: "/dashboard/projects",
                accent: "bg-slate-100 text-slate-700 border-slate-200",
              },
              {
                label: "Total Beds",
                value: occupancy ? `${occupancy.totalBeds}` : "—",
                sub: occupancy ? `${occupancy.totalRooms} rooms` : "No rooms yet",
                icon: Bed,
                href: "/dashboard/property",
                accent: "bg-slate-50 text-slate-600 border-slate-200/60",
              },
              {
                label: "Occupied",
                value: occupancy ? `${occupancy.occupiedBeds}` : "—",
                sub: occupancy && occupancy.totalBeds > 0 ? `${occupancy.occupancyRate}% rate` : "Set up rooms",
                icon: UserCheck,
                href: "/dashboard/property",
                accent: "bg-emerald-50 text-emerald-700 border-emerald-100/50",
              },
              {
                label: "Vacant",
                value: occupancy ? `${occupancy.vacantBeds}` : "—",
                sub: upcomingVacancies.length > 0 ? `${upcomingVacancies.length} vacating soon` : "All stable",
                icon: TrendingUp,
                href: "/dashboard/property",
                accent: "bg-slate-50 text-slate-500 border-slate-200/60",
              },
            ].map(({ label, value, sub, icon: Icon, href, accent }) => (
              <Link key={label} href={href} className="group bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${accent}`}>
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-800 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <div className="text-3xl font-extrabold text-slate-800 tracking-tight leading-none mb-1">{value}</div>
                <p className="text-[9px] uppercase tracking-widest font-black text-slate-400 mt-1">{label}</p>
                <p className="text-[10px] text-slate-500 mt-0.5 font-medium">{sub}</p>
              </Link>
            ))}
          </div>

          {/* 2. Active Residents Section */}
          {activeTenants.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-[2rem] p-7 sm:p-8 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 px-1">
                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-800">Active Residents</h3>
                  <p className="text-xs text-slate-400 mt-0.5 font-medium">Currently registered tenants in your spaces</p>
                </div>
                <span className="self-start sm:self-auto bg-slate-50 text-slate-600 border border-slate-200 text-xs font-bold px-3.5 py-1 rounded-full shadow-xs">
                  {activeTenants.length} Total
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600 border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-slate-100 text-[10px] uppercase tracking-wider font-extrabold text-slate-400">
                      <th className="py-3 px-4 pl-1">Tenant Name</th>
                      <th className="py-3 px-4">Room</th>
                      <th className="py-3 px-4">Phone</th>
                      <th className="py-3 px-4">Move-in Date</th>
                      <th className="py-3 px-4 pr-1 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100/50">
                    {activeTenants.map((t) => (
                      <tr key={t.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="py-3.5 px-4 pl-1 font-bold text-slate-800 flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-[10px] font-extrabold text-slate-500 uppercase shrink-0">
                            {t.name.charAt(0)}
                          </div>
                          {t.name}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-slate-700">Room {t.roomNumber}</td>
                        <td className="py-3.5 px-4 text-xs font-medium text-slate-550">{t.phone ?? "—"}</td>
                        <td className="py-3.5 px-4 text-xs font-medium text-slate-500">{fmtDate(t.moveInDate)}</td>
                        <td className="py-3.5 px-4 pr-1 text-right">
                          <span className={`inline-block text-[9px] uppercase tracking-widest font-black px-2.5 py-1 rounded-md border ${
                            t.status === "Occupied"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                              : "bg-amber-50 text-amber-700 border-amber-100"
                          }`}>
                            {t.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. Occupancy Progress Bar Section */}
          <div>
            {/* Occupancy bar — only when rooms exist */}
            {occupancy && occupancy.totalRooms > 0 && (
              <div className="bg-white border border-slate-200 rounded-[2rem] p-7 sm:p-8 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                  <div>
                    <p className="text-[9px] uppercase tracking-widest font-black text-slate-400">Occupancy</p>
                    <p className="font-display text-4.5xl font-black text-slate-850 mt-1">
                      {occupancy.occupancyRate}<span className="text-xl text-slate-500 font-light">%</span>
                    </p>
                  </div>
                  <div className="flex gap-6">
                    <div>
                      <p className="font-extrabold text-slate-800 text-xl leading-none">{occupancy.occupiedBeds}</p>
                      <p className="text-[9px] uppercase tracking-widest font-black text-emerald-600 mt-1.5">Occupied</p>
                    </div>
                    <div>
                      <p className="font-extrabold text-slate-800 text-xl leading-none">{occupancy.vacantBeds}</p>
                      <p className="text-[9px] uppercase tracking-widest font-black text-slate-400 mt-1.5">Vacant</p>
                    </div>
                    <div>
                      <p className="font-extrabold text-slate-800 text-xl leading-none">{occupancy.totalBeds}</p>
                      <p className="text-[9px] uppercase tracking-widest font-black text-slate-400 mt-1.5">Total</p>
                    </div>
                  </div>
                </div>

                {/* Visual occupancy bar */}
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-slate-400 to-slate-800 transition-all duration-1000"
                    style={{ width: `${occupancy.occupancyRate}%` }}
                  />
                </div>
                <div className="flex justify-between mt-3">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">0%</span>
                  <Link href="/dashboard/property" className="text-[9px] font-black text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-1">
                    Manage Rooms <ArrowRight className="w-3 h-3" />
                  </Link>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">100%</span>
                </div>
              </div>
            )}

            {/* Setup rooms CTA when no rooms */}
            {occupancy && occupancy.totalRooms === 0 && (
              <Link
                href="/dashboard/property"
                className="flex items-center justify-between bg-slate-50/50 border border-dashed border-slate-200 rounded-[2rem] p-7 hover:bg-slate-50 hover:border-slate-350 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl border border-slate-200 flex items-center justify-center group-hover:border-slate-300 transition-all">
                    <Bed className="w-5 h-5 text-slate-500" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-850 text-sm">Set up your rooms & tenants</p>
                    <p className="text-[9px] uppercase tracking-widest font-black text-slate-400 mt-0.5">Property Management</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-350 group-hover:translate-x-1 group-hover:text-slate-800 transition-all" />
              </Link>
            )}
          </div>

          {/* 4. Upcoming Vacancies Section */}
          {occupancy && (
            <div className="bg-white border border-slate-200 rounded-[2rem] p-7 shadow-xs">
              <div className="flex items-center justify-between mb-6 px-1">
                <div>
                  <p className="text-[9px] uppercase tracking-widest font-black text-slate-400">Upcoming Vacancies</p>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Expected space availability</p>
                </div>
                {upcomingVacancies.length > 0 && (
                  <span className="bg-slate-100 text-slate-600 border border-slate-200 text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
                    {upcomingVacancies.length}
                  </span>
                )}
              </div>

              <div>
                {upcomingVacancies.length === 0 ? (
                  <div className="py-6 text-center">
                    <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center mx-auto mb-3 border border-emerald-100/50">
                      <UserCheck className="w-5 h-5 text-emerald-600" />
                    </div>
                    <p className="text-sm font-bold text-slate-800">All Stable</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">No upcoming vacancies</p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {upcomingVacancies.map((v, i) => (
                      <div key={i} className="flex items-center justify-between bg-amber-50/10 border border-amber-100/20 rounded-xl px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                            <span className="text-[10px] font-extrabold text-slate-600">{v.name.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800 leading-none">{v.name}</p>
                            <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400 mt-1">Room {v.roomNumber}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[9px] uppercase tracking-widest font-black text-amber-700 leading-none">Vacating</p>
                          <p className="text-xs font-bold text-slate-700 mt-1">{fmtDate(v.moveOutDate)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/dashboard/property" className="mt-6 flex items-center justify-center gap-1 text-[9px] uppercase tracking-widest font-extrabold text-slate-400 hover:text-slate-900 transition-colors pt-4 border-t border-slate-100 font-bold">
                View all rooms
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {/* 5. LIVE ON STUDYO.SPACE Section */}
          <div className="relative overflow-hidden bg-white border border-slate-200/90 rounded-[2rem] p-8 sm:p-10 shadow-xs">
            <div className="absolute -top-16 -right-16 w-64 h-64 bg-slate-50 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-slate-50/50 rounded-full blur-2xl pointer-events-none" />

            <div className="relative flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-[9px] uppercase tracking-[0.3em] text-slate-400 font-extrabold">Live on Studyo.space</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight leading-tight mb-2">
                  {portfolio.studioName}
                </h2>
                <p className="text-slate-500 font-bold hover:text-slate-800 hover:underline text-xs truncate">
                  studyo.space/space/{portfolio.slug}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
                <a
                  href={`/space/${portfolio.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold bg-slate-900 text-white px-6 py-3.5 rounded-xl hover:bg-slate-800 transition-all shadow-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  View Site
                </a>
                <ShareButton slug={portfolio.slug} studioName={portfolio.studioName} />
                <Link
                  href="/dashboard/profile"
                  className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold border border-slate-200 text-slate-500 px-6 py-3.5 rounded-xl hover:border-slate-400 hover:text-slate-800 transition-all bg-white"
                >
                  Edit Profile
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}