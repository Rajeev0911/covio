import { getSession } from "@/lib/auth-jwt";
import { getPortfolio } from "@/actions/portfolio";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getSession();
  const portfolio = await getPortfolio();

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl font-medium text-stone-900 mb-1">
        Welcome back, {(session as any)?.name?.split(" ")[0] ?? "Designer"}
      </h1>
      <p className="text-stone-400 text-sm mb-8">Here&apos;s your portfolio overview</p>

      {!portfolio ? (
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8 text-center">
          <p className="font-display text-xl text-stone-600 mb-2">Set up your portfolio</p>
          <p className="text-sm text-stone-400 mb-6">Create your profile to get your public portfolio link</p>
          <Link
            href="/dashboard/profile"
            className="inline-flex bg-stone-900 text-white text-sm px-6 py-2.5 rounded-xl hover:bg-stone-700 transition-all"
          >
            Create Profile
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
            <p className="text-xs text-stone-400 uppercase tracking-wider mb-1">Your Portfolio</p>
            <p className="font-display text-2xl font-medium text-stone-900 mb-3">{portfolio.studioName}</p>
            <a
              href={`/p/${portfolio.slug}`}
              target="_blank"
              className="text-sm text-stone-500 hover:text-stone-900 underline underline-offset-4 transition-colors"
            >
              covio.app/p/{portfolio.slug}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
              <p className="text-xs text-stone-400 uppercase tracking-wider mb-1">Projects</p>
              <p className="font-display text-3xl font-medium text-stone-900">
                {portfolio.projects?.length ?? 0}
                <span className="text-stone-300 text-xl"> / 3</span>
              </p>
            </div>
            <Link
              href="/dashboard/projects"
              className="bg-stone-900 rounded-2xl p-6 flex items-end hover:bg-stone-700 transition-colors group"
            >
              <span className="text-white text-sm font-medium">Add Project →</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}