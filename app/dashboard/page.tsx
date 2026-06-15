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

  const spaceCount = portfolio?.spaces?.length ?? 0;
  const spaceLimit = 3;

  return (
    <div className="max-w-5xl flex flex-col gap-12 pb-12 text-slate-900">

      {!portfolio ? (
        /* ── Empty State ── */
        <div className="bg-white rounded-3xl border border-slate-200 p-12 sm:p-20 text-center shadow-sm">
          <div className="w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-indigo-100">
            <Compass className="w-10 h-10 text-indigo-600" />
          </div>
          <h2 className="text-4xl font-extrabold mb-4 tracking-tight text-slate-900">Set up your space</h2>
          <p className="text-slate-600 text-base max-w-sm mx-auto mb-10 font-medium leading-relaxed">
            Create your profile, set up your PG/Flat, add images, and get your public listing live.
          </p>
          <Link href="/dashboard/profile" className="inline-block bg-indigo-600 text-white text-sm font-bold px-10 py-4 rounded-xl hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg">
            Create My Profile
          </Link>
        </div>
      ) : (
        <>
          {/* 1. Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                label: "Spaces",
                value: `${spaceCount}`,
                sub: `of ${spaceLimit} used`,
                icon: Folder,
                href: "/dashboard/spaces",
                accent: "bg-indigo-50 text-indigo-600 border-indigo-100",
              },
              {
                label: "Total Beds",
                value: occupancy ? `${occupancy.totalBeds}` : "—",
                sub: occupancy ? `${occupancy.totalRooms} rooms` : "No rooms yet",
                icon: Bed,
                href: "/dashboard/property",
                accent: "bg-blue-50 text-blue-600 border-blue-100",
              },
              {
                label: "Occupied",
                value: occupancy ? `${occupancy.occupiedBeds}` : "—",
                sub: occupancy && occupancy.totalBeds > 0 ? `${occupancy.occupancyRate}% rate` : "Set up rooms",
                icon: UserCheck,
                href: "/dashboard/property",
                accent: "bg-emerald-50 text-emerald-600 border-emerald-100",
              },
              {
                label: "Vacant",
                value: occupancy ? `${occupancy.vacantBeds}` : "—",
                sub: upcomingVacancies.length > 0 ? `${upcomingVacancies.length} vacating soon` : "All stable",
                icon: TrendingUp,
                href: "/dashboard/property",
                accent: "bg-amber-50 text-amber-600 border-amber-100",
              },
            ].map(({ label, value, sub, icon: Icon, href, accent }) => (
              <Link key={label} href={href} className="group bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center border ${accent}`}>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 text-slate-300 group-hover:text-indigo-600 transition-colors" />
                </div>
                <div className="text-xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-none mb-1.5 sm:mb-2">{value}</div>
                <p className="text-[10px] sm:text-xs font-semibold text-slate-500 mb-0.5 sm:mb-1">{label}</p>
                <p className="text-[9px] sm:text-xs text-slate-400 font-medium line-clamp-1">{sub}</p>
              </Link>
            ))}
          </div>

          {/* 2. Active Residents Section */}
          {activeTenants.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Active Residents</h3>
                  <p className="text-sm text-slate-500 mt-1 font-medium">Currently registered tenants in your spaces</p>
                </div>
                <span className="self-start sm:self-auto bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-bold px-4 py-1.5 rounded-full">
                  {activeTenants.length} Total
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600 border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-slate-100 text-xs font-semibold text-slate-400">
                      <th className="py-4 px-4 pl-0">Tenant Name</th>
                      <th className="py-4 px-4">Room</th>
                      <th className="py-4 px-4">Sharing</th>
                      <th className="py-4 px-4">Phone</th>
                      <th className="py-4 px-4">Move-in</th>
                      <th className="py-4 px-4">Move-out</th>
                      <th className="py-4 px-4 pr-0 text-right">Rent Paid</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100/50">
                    {activeTenants.map((t) => (
                      <tr key={t.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="py-4 px-4 pl-0 font-bold text-slate-900 flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500 uppercase shrink-0">
                            {t.name.charAt(0)}
                          </div>
                          {t.name}
                        </td>
                        <td className="py-4 px-4 font-semibold text-slate-700">Room {t.roomNumber}</td>
                        <td className="py-4 px-4 text-slate-500 text-xs">{t.roomType}</td>
                        <td className="py-4 px-4 text-slate-500">{t.phone ?? "—"}</td>
                        <td className="py-4 px-4 text-slate-500">{fmtDate(t.moveInDate)}</td>
                        <td className="py-4 px-4 text-slate-500">{fmtDate(t.moveOutDate)}</td>
                        <td className="py-4 px-4 pr-0 text-right">
                          <span className={`inline-block text-[10px] font-bold px-3 py-1 rounded-full border ${
                            t.rentPaid
                              ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                              : "bg-rose-50 text-rose-700 border-rose-100"
                          }`}>
                            {t.rentPaid ? "Yes" : "No"}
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
              <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-1">Overall Occupancy</p>
                    <p className="text-5xl font-extrabold text-slate-900">
                      {occupancy.occupancyRate}<span className="text-2xl text-slate-400 font-medium">%</span>
                    </p>
                  </div>
                  <div className="flex gap-8">
                    <div>
                      <p className="font-bold text-slate-900 text-2xl leading-none">{occupancy.occupiedBeds}</p>
                      <p className="text-xs font-semibold text-emerald-600 mt-2">Occupied</p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-2xl leading-none">{occupancy.vacantBeds}</p>
                      <p className="text-xs font-semibold text-slate-400 mt-2">Vacant</p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-2xl leading-none">{occupancy.totalBeds}</p>
                      <p className="text-xs font-semibold text-slate-400 mt-2">Total</p>
                    </div>
                  </div>
                </div>

                {/* Visual occupancy bar */}
                <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden mb-4">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all duration-1000"
                    style={{ width: `${occupancy.occupancyRate}%` }}
                  />
                </div>
                <div className="flex justify-between">
                  <span className="text-xs font-semibold text-slate-400">0%</span>
                  <Link href="/dashboard/property" className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors flex items-center gap-1.5">
                    Manage Rooms <ArrowRight className="w-4 h-4" />
                  </Link>
                  <span className="text-xs font-semibold text-slate-400">100%</span>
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
                    <p className="text-[9px] uppercase tracking-widest font-black text-slate-400 mt-0.5">Operations</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-350 group-hover:translate-x-1 group-hover:text-slate-800 transition-all" />
              </Link>
            )}
          </div>

          {/* 4. Upcoming Vacancies Section */}
          {occupancy && (
            <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Upcoming Vacancies</h3>
                  <p className="text-sm text-slate-500 font-medium mt-1">Expected space availability</p>
                </div>
                {upcomingVacancies.length > 0 && (
                  <span className="bg-amber-50 text-amber-700 border border-amber-100 text-xs font-bold px-3 py-1 rounded-full">
                    {upcomingVacancies.length}
                  </span>
                )}
              </div>

              <div>
                {upcomingVacancies.length === 0 ? (
                  <div className="py-10 text-center bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                      <UserCheck className="w-6 h-6 text-emerald-500" />
                    </div>
                    <p className="text-base font-bold text-slate-900">All Stable</p>
                    <p className="text-sm text-slate-500 mt-1">No upcoming vacancies</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {upcomingVacancies.map((v, i) => (
                      <div key={i} className="flex items-center justify-between bg-white border border-slate-100 rounded-2xl px-5 py-4 shadow-sm">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center shrink-0">
                            <span className="text-sm font-bold text-indigo-600">{v.name.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">{v.name}</p>
                            <p className="text-xs font-medium text-slate-500 mt-0.5">Room {v.roomNumber}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">Vacating</p>
                          <p className="text-sm font-bold text-slate-700 mt-1">{fmtDate(v.moveOutDate)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/dashboard/property" className="mt-8 flex items-center justify-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors pt-6 border-t border-slate-100">
                View all rooms
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          )}

          {/* 5. LIVE ON STUDYO.SPACE Section */}
          <div className="relative overflow-hidden bg-white border border-slate-200 rounded-3xl p-10 shadow-sm">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/50 rounded-full blur-3xl -mr-32 -mt-32" />

            <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Live on Studyo.space</span>
                </div>
                <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
                  {portfolio.studioName}
                </h2>
                <p className="text-indigo-600 font-bold hover:underline text-sm inline-flex items-center gap-2">
                  studyo.space/space/{portfolio.slug}
                  <ExternalLink className="w-4 h-4" />
                </p>
              </div>

              <div className="flex flex-wrap gap-4 shrink-0">
                <a
                  href={`/space/${portfolio.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-2 text-sm font-bold bg-indigo-600 text-white px-8 py-3.5 rounded-xl hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg"
                >
                  View Site
                </a>
                <ShareButton slug={portfolio.slug} studioName={portfolio.studioName} />
                <Link
                  href="/dashboard/profile"
                  className="inline-flex items-center gap-2 text-sm font-bold border border-slate-200 text-slate-700 px-8 py-3.5 rounded-xl hover:bg-slate-50 transition-all bg-white"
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