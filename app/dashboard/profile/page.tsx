import { getPortfolio } from "@/actions/portfolio";
import { ProfileForm } from "@/components/forms/profile-form";

export default async function ProfilePage() {
  const portfolio = await getPortfolio();

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl font-medium text-stone-900 mb-1">Profile</h1>
      <p className="text-stone-400 text-sm mb-8">Customize how your portfolio appears to clients</p>
      <ProfileForm portfolio={portfolio} />
    </div>
  );
}