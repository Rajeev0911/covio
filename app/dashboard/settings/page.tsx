import { getSession } from "@/lib/auth-jwt";
import { getPortfolio } from "@/actions/portfolio";
import { SettingsForm } from "@/components/forms/settings-form";

export default async function SettingsPage() {
  const session = await getSession() as { name: string; email: string };
  const portfolio = await getPortfolio();

  return (
    <div className="max-w-2xl">
      <header className="mb-12">
        <span className="text-[11px] uppercase tracking-[0.5em] text-slate-400 mb-6 block font-bold">Account</span>
        <h1 className="font-display text-8xl font-bold text-slate-800 mb-6 tracking-tighter leading-none">
          Settings
        </h1>
        <p className="text-slate-500 text-lg font-medium tracking-wide">Manage your account and website preferences.</p>
      </header>

      <div className="flex flex-col gap-10">
        <SettingsForm 
          initialName={session?.name ?? ""} 
          initialSlug={portfolio?.slug ?? ""} 
        />

        <div className="bg-slate-50 rounded-[2.5rem] p-10 flex flex-col gap-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-slate-300 font-bold px-4">Account Information</p>
          <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <span className="text-sm text-slate-400 font-bold">Email Address</span>
            <span className="text-sm text-slate-900 font-bold">{session?.email}</span>
          </div>
          {portfolio && (
            <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <span className="text-sm text-slate-400 font-bold">Current Plan</span>
              <span className="text-[10px] bg-slate-200 text-slate-600 px-3 py-1 rounded-lg font-bold uppercase tracking-wider">Free</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}