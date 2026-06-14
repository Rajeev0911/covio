import { getPortfolio } from "@/actions/portfolio";
import { SpacesClient } from "@/components/portfolio/spaces-client";

export default async function SpacesPage() {
  const portfolio = await getPortfolio();

  if (!portfolio) {
    return (
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl font-medium text-stone-900 mb-8">Spaces</h1>
        <div className="bg-white rounded-2xl border border-stone-100 p-8 text-center">
          <p className="text-stone-500 text-sm">Set up your profile first before adding spaces.</p>
        </div>
      </div>
    );
  }

  const category = portfolio.category || "Interior Design";
  const spaceTitle = category === "PG" ? "My Rooms" : category === "Flat" ? "My Units" : "My Spaces";

  return (
    <div className="max-w-4xl">
      <header className="mb-8 sm:mb-12">
        <span className="text-[11px] uppercase tracking-[0.5em] text-slate-400 mb-4 block font-bold">Gallery</span>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-bold text-slate-800 mb-4 sm:mb-6 tracking-tighter leading-none">
              {spaceTitle}
            </h1>
            <p className="text-slate-500 text-sm sm:text-base md:text-lg font-medium tracking-wide">
              {category === "PG" ? "Manage the rooms and amenities of your PG." : category === "Flat" ? "Manage your available flats and units." : "Manage the spaces shown on your website."}
            </p>
          </div>
          <div className="text-left sm:text-right pb-2 shrink-0">
            <p className="text-[11px] uppercase tracking-[0.3em] text-slate-400 font-bold">
              {portfolio.spaces?.length ?? 0} / 3 Used
            </p>
          </div>
        </div>
      </header>
      <SpacesClient 
        portfolioId={portfolio.id} 
        spaces={portfolio.spaces ?? []} 
        category={category}
      />
    </div>
  );
}