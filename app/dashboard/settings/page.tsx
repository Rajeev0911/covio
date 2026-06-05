import { getSession } from "@/lib/auth-jwt";
import { getPortfolio } from "@/actions/portfolio";

export default async function SettingsPage() {
  const session = await getSession();
  const portfolio = await getPortfolio();

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl font-medium text-stone-900 mb-1">Settings</h1>
      <p className="text-stone-400 text-sm mb-8">Manage your account settings</p>

      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8 flex flex-col gap-6">
        <div>
          <p className="text-xs text-stone-400 uppercase tracking-wider mb-3">Account</p>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-stone-600">Email</span>
              <span className="text-sm text-stone-900">{(session as any)?.email}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-stone-600">Name</span>
              <span className="text-sm text-stone-900">{(session as any)?.name ?? "—"}</span>
            </div>
          </div>
        </div>

        {portfolio && (
          <div>
            <p className="text-xs text-stone-400 uppercase tracking-wider mb-3">Portfolio</p>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-stone-600">Public URL</span>
                <a
                  href={`/p/${portfolio.slug}`}
                  target="_blank"
                  className="text-sm text-stone-500 hover:text-stone-900 underline underline-offset-2"
                >
                  /p/{portfolio.slug}
                </a>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-stone-600">Plan</span>
                <span className="text-xs bg-stone-100 text-stone-600 px-2.5 py-1 rounded-full">Free</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}