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

  const userName = (session as any)?.name?.split(" ")[0] ?? "there";
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  function fmtDate(date: Date) {
    return new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  }

  const projectCount = portfolio?.projects?.length ?? 0;
  const projectLimit = 3;

  return (
    <div className="max-w-5xl space-y-10 pb-12">

      {/* ── Greeting Header Banner ── */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 p-8 sm:p-10 text-white shadow-xl shadow-neutral-950/20 border border-neutral-800">
        <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-[#A79277]/10 blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-10 w-44 h-44 rounded-full bg-neutral-800/30 blur-2xl pointer-events-none" />
        
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6 z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#A79277] text-[9px] uppercase tracking-[0.25em] font-black mb-3">
              <Sparkles className="w-3 h-3" />
              {greeting}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Hello, {userName} <span className="inline-block animate-bounce">👋</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 mt-2 font-medium max-w-xl">
              {portfolio 
                ? `Welcome back! You're currently managing ${portfolio.studioName}. Check your latest occupancy rate and custom website listings below.` 
                : "Let's get your creative space set up. Create your profile to launch your beautiful workspace listing live on Studyo.space."}
            </p>
          </div>

          {portfolio && (
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={`/space/${portfolio.slug}`}
                target="_blank"
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-black text-white bg-white/5 border border-white/10 px-5 py-3 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 hover:border-[#A79277] transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                View Live Site
              </a>
              <ShareButton slug={portfolio.slug} studioName={portfolio.studioName} />
            </div>
          )}
        </div>
      </div>

      {!portfolio ? (
        /* ── Empty State ── */
        <div className="bg-neutral-50 rounded-[2rem] border-2 border-dashed border-neutral-200/60 p-10 sm:p-16 text-center shadow-sm">
          <div className="w-16 h-16 bg-[#A79277]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-[#A79277]/20">
            <Compass className="w-8 h-8 text-[#A79277]" />
          </div>
          <h2 className="font-display text-3xl font-bold mb-3 tracking-tight text-neutral-900">Set up your space</h2>
          <p className="text-neutral-500 text-sm max-w-sm mx-auto mb-8 font-medium leading-relaxed">
            Create your profile, set up your PG/Flat, add images, and get your public listing live.
          </p>
          <Link href="/dashboard/profile" className="inline-block bg-neutral-900 text-white text-[10px] uppercase tracking-widest font-bold px-8 py-4 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all shadow-md hover:shadow-lg">
            Create My Profile
          </Link>
        </div>
      ) : (
        <>
          {/* ── Premium Stats Grid ── */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                label: "Projects",
                value: `${projectCount}`,
                sub: `of ${projectLimit} used`,
                icon: Folder,
                href: "/dashboard/projects",
                accent: "bg-amber-50 text-[#A79277] border-amber-100/50",
              },
              {
                label: "Total Beds",
                value: occupancy ? `${occupancy.totalBeds}` : "—",
                sub: occupancy ? `${occupancy.totalRooms} rooms` : "No rooms yet",
                icon: Bed,
                href: "/dashboard/property",
                accent: "bg-neutral-50 text-neutral-800 border-neutral-200/50",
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
                accent: "bg-neutral-50 text-neutral-500 border-neutral-200/50",
              },
            ].map(({ label, value, sub, icon: Icon, href, accent }) => (
              <Link key={label} href={href} className="group bg-white border border-neutral-200/40 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-300 group-hover:text-[#A79277] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <div className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-900 leading-none mb-1">{value}</div>
                <p className="text-[9px] uppercase tracking-widest font-black text-neutral-400 mt-1">{label}</p>
                <p className="text-[10px] text-neutral-500 mt-1 font-medium">{sub}</p>
              </Link>
            ))}
          </div>

          {/* ── Main Content Area ── */}
          <div className="grid grid-cols-12 gap-6">

            {/* Left column — site card + occupancy bar */}
            <div className="col-span-12 lg:col-span-8 space-y-6">

              {/* Site card */}
              <div className="relative overflow-hidden bg-neutral-900 rounded-[2rem] p-8 sm:p-10 shadow-lg border border-neutral-800">
                <div className="absolute -top-16 -right-16 w-64 h-64 bg-[#A79277]/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-neutral-800/30 rounded-full blur-2xl pointer-events-none" />

                <div className="relative flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                      <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-400 font-black">Live on Studyo.space</span>
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight mb-2">
                      {portfolio.studioName}
                    </h2>
                    <p className="text-neutral-500 text-xs sm:text-sm font-semibold mb-8 truncate">
                      studyo.space/space/{portfolio.slug}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`/space/${portfolio.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold bg-[#A79277] text-neutral-950 px-6 py-3.5 rounded-xl hover:bg-[#bda88d] transition-all shadow-md hover:shadow-lg"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      View Site
                    </a>
                    <ShareButton slug={portfolio.slug} studioName={portfolio.studioName} />
                    <Link
                      href="/dashboard/profile"
                      className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold border border-neutral-700 text-neutral-400 px-6 py-3.5 rounded-xl hover:border-neutral-500 hover:text-white transition-all"
                    >
                      Edit Profile
                    </Link>
                  </div>
                </div>
              </div>

              {/* Occupancy bar — only when rooms exist */}
              {occupancy && occupancy.totalRooms > 0 && (
                <div className="bg-white border border-neutral-200/50 rounded-[2rem] p-7 sm:p-8 shadow-sm">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <p className="text-[9px] uppercase tracking-widest font-black text-neutral-400">Occupancy</p>
                      <p className="font-display text-4.5xl font-black text-neutral-900 mt-1">
                        {occupancy.occupancyRate}<span className="text-xl text-[#A79277] font-light">%</span>
                      </p>
                    </div>
                    <div className="flex gap-6 text-right">
                      <div>
                        <p className="font-extrabold text-neutral-950 text-xl leading-none">{occupancy.occupiedBeds}</p>
                        <p className="text-[9px] uppercase tracking-widest font-black text-emerald-600 mt-1">Occupied</p>
                      </div>
                      <div>
                        <p className="font-extrabold text-neutral-950 text-xl leading-none">{occupancy.vacantBeds}</p>
                        <p className="text-[9px] uppercase tracking-widest font-black text-neutral-400 mt-1">Vacant</p>
                      </div>
                      <div>
                        <p className="font-extrabold text-neutral-950 text-xl leading-none">{occupancy.totalBeds}</p>
                        <p className="text-[9px] uppercase tracking-widest font-black text-neutral-400 mt-1">Total</p>
                      </div>
                    </div>
                  </div>

                  {/* Visual occupancy bar */}
                  <div className="w-full bg-neutral-100 rounded-full h-3.5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#A79277] to-neutral-800 transition-all duration-1000"
                      style={{ width: `${occupancy.occupancyRate}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-3">
                    <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">0%</span>
                    <Link href="/dashboard/property" className="text-[9px] font-black text-[#A79277] uppercase tracking-widest hover:text-neutral-950 transition-colors flex items-center gap-1">
                      Manage Rooms <ArrowRight className="w-3 h-3" />
                    </Link>
                    <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">100%</span>
                  </div>
                </div>
              )}

              {/* Setup rooms CTA when no rooms */}
              {occupancy && occupancy.totalRooms === 0 && (
                <Link
                  href="/dashboard/property"
                  className="flex items-center justify-between bg-amber-50/40 border border-dashed border-[#A79277]/20 rounded-[2rem] p-7 hover:bg-amber-50/70 hover:border-[#A79277]/40 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl border border-neutral-200/50 flex items-center justify-center group-hover:border-[#A79277] transition-all">
                      <Bed className="w-5 h-5 text-[#A79277]" />
                    </div>
                    <div>
                      <p className="font-bold text-neutral-800 text-sm">Set up your rooms & tenants</p>
                      <p className="text-[9px] uppercase tracking-widest font-black text-neutral-400 mt-0.5">Property Management</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-neutral-300 group-hover:translate-x-1 group-hover:text-neutral-600 transition-all" />
                </Link>
              )}
            </div>

            {/* Right column — quick actions + vacancies */}
            <div className="col-span-12 lg:col-span-4 space-y-6">

              {/* Quick Actions */}
              <div className="bg-white border border-neutral-200/50 rounded-[2rem] p-6 shadow-sm">
                <p className="text-[9px] uppercase tracking-widest font-black text-neutral-400 mb-4 px-2">Quick Actions</p>
                <div className="space-y-1">
                  {[
                    { label: "Edit Profile", href: "/dashboard/profile", icon: User },
                    { label: "Add Project", href: "/dashboard/projects", icon: Folder },
                    { label: "Manage Rooms", href: "/dashboard/property", icon: Bed },
                    { label: "Site Sections", href: "/dashboard/sections", icon: Layers },
                    { label: "Settings", href: "/dashboard/settings", icon: Settings },
                  ].map(({ label, href, icon: Icon }) => (
                    <Link
                      key={label}
                      href={href}
                      className="flex items-center justify-between px-4 py-3.5 rounded-xl hover:bg-neutral-50 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-500 group-hover:bg-[#A79277]/10 group-hover:text-[#A79277] transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-neutral-700 group-hover:text-neutral-900 transition-colors">{label}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-neutral-300 group-hover:text-neutral-600 group-hover:translate-x-0.5 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Upcoming Vacancies */}
              {occupancy && occupancy.totalRooms > 0 && (
                <div className="bg-white border border-neutral-200/50 rounded-[2rem] p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4 px-2">
                    <p className="text-[9px] uppercase tracking-widest font-black text-neutral-400">Upcoming Vacancies</p>
                    {upcomingVacancies.length > 0 && (
                      <span className="bg-amber-100 text-amber-800 text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
                        {upcomingVacancies.length}
                      </span>
                    )}
                  </div>

                  {upcomingVacancies.length === 0 ? (
                    <div className="py-6 text-center">
                      <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center mx-auto mb-3 border border-emerald-100/50">
                        <UserCheck className="w-5 h-5 text-emerald-600" />
                      </div>
                      <p className="text-xs font-bold text-neutral-800">All Stable</p>
                      <p className="text-[10px] text-neutral-400 mt-0.5">No upcoming vacancies</p>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {upcomingVacancies.map((v, i) => (
                        <div key={i} className="flex items-center justify-between bg-amber-50/40 border border-amber-100/40 rounded-xl px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center shrink-0">
                              <span className="text-[10px] font-black text-amber-800">{v.name.charAt(0)}</span>
                            </div>
                            <div>
                              <p className="text-xs font-bold text-neutral-800 leading-none">{v.name}</p>
                              <p className="text-[9px] uppercase tracking-widest font-bold text-neutral-400 mt-1">Room {v.roomNumber}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-[9px] uppercase tracking-widest font-black text-amber-700 leading-none">Vacating</p>
                            <p className="text-xs font-bold text-neutral-700 mt-1">{fmtDate(v.moveOutDate)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <Link href="/dashboard/property" className="mt-4 flex items-center justify-center gap-1 text-[9px] uppercase tracking-widest font-black text-neutral-400 hover:text-[#A79277] transition-colors pt-3 border-t border-neutral-100 font-bold">
                    View all rooms
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}