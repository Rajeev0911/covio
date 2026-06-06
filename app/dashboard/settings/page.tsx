import { getSession } from "@/lib/auth-jwt";
import { getPortfolio } from "@/actions/portfolio";

export default async function SettingsPage() {
  const session = await getSession();
  const portfolio = await getPortfolio();

  return (
    <div className="max-w-xl">
      <header className="mb-12">
        <span className="text-[11px] uppercase tracking-[0.5em] text-slate-400 mb-6 block font-bold">Account</span>
        <h1 className="font-display text-8xl font-bold text-slate-800 mb-6 tracking-tighter leading-none">
          Settings
        </h1>
        <p className="text-slate-500 text-lg font-medium tracking-wide">Manage your account and preferences.</p>
      </header>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 flex flex-col gap-10 shadow-sm">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-slate-300 font-bold mb-6">Profile Details</p>
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl">
              <span className="text-sm text-slate-400 font-bold">Email Address</span>
              <span className="text-sm text-slate-900 font-bold">{(session as any)?.email}</span>
            </div>
            <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl">
              <span className="text-sm text-slate-400 font-bold">Display Name</span>
              <span className="text-sm text-slate-900 font-bold">{(session as any)?.name ?? "—"}</span>
            </div>
          </div>
        </div>

        {portfolio && (
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-300 font-bold mb-6">Website Link</p>
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl">
                <span className="text-sm text-slate-400 font-bold">Public URL</span>
                <a
                  href={`/p/${portfolio.slug}`}
                  target="_blank"
                  className="text-sm text-slate-900 font-bold hover:text-slate-600 transition-all"
                >
                  /p/{portfolio.slug}
                </a>
              </div>
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl">
                <span className="text-sm text-slate-400 font-bold">Current Plan</span>
                <span className="text-[10px] bg-slate-200 text-slate-600 px-3 py-1 rounded-lg font-bold uppercase tracking-wider">Free</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}