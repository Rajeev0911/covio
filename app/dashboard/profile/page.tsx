import { getPortfolio } from "@/actions/portfolio";
import { ProfileForm } from "@/components/forms/profile-form";

export default async function ProfilePage() {
  const portfolio = await getPortfolio();

  return (
    <div className="max-w-4xl">
      <header className="mb-8 sm:mb-12">
        <span className="text-[11px] uppercase tracking-[0.5em] text-slate-400 mb-4 block font-bold">Settings</span>
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-bold text-slate-800 mb-4 sm:mb-6 tracking-tighter leading-none">
          My Profile
        </h1>
        <p className="text-slate-500 text-sm sm:text-base md:text-lg font-medium tracking-wide">Personalize how you appear on your website.</p>
      </header>
      <ProfileForm portfolio={portfolio as any} />
    </div>
  );
}