import { getPortfolio } from "@/actions/portfolio";
import { ProfileForm } from "@/components/forms/profile-form";

export default async function ProfilePage() {
  const portfolio = await getPortfolio();

  return (
    <div className="max-w-4xl">
      <header className="mb-16">
        <span className="text-[10px] uppercase tracking-[0.4em] text-stone-400 mb-4 block font-medium">Identity</span>
        <h1 className="font-display text-5xl font-light text-[#1a1817] mb-2 tracking-tight italic">
          Profile Settings
        </h1>
        <p className="text-stone-400 text-sm font-light tracking-wide">Refine your public persona and studio details.</p>
      </header>
      <ProfileForm portfolio={portfolio} />
    </div>
  );
}