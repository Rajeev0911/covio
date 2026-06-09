import { getPortfolio } from "@/actions/portfolio";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { SectionsClient } from "@/components/dashboard/sections-client";

export default async function SectionsPage() {
  const portfolio = await getPortfolio();

  if (!portfolio) {
    return (
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-slate-800 mb-6 tracking-tighter">Site Sections</h1>
        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 text-center shadow-sm">
          <p className="text-slate-500 text-sm sm:text-base">Create your profile first before adding custom sections.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl">
      <header className="mb-8 sm:mb-12">
        <span className="text-[11px] uppercase tracking-[0.5em] text-slate-400 mb-4 block font-bold">Customization</span>
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-bold text-slate-800 mb-4 sm:mb-6 tracking-tighter leading-none">
          Site Sections
        </h1>
        <p className="text-slate-500 text-sm sm:text-base md:text-lg font-medium tracking-wide">Manage extra content like About sections, FAQs, and Testimonials.</p>
      </header>
      
      <SectionsClient portfolio={portfolio as any} category={portfolio.category || "Interior Design"} />
    </div>
  );
}
