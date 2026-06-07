import Link from "next/link";
import { getAllPortfolios } from "@/actions/portfolio";

export default async function MarketplacePage() {
  const portfolios = await getAllPortfolios();

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#2C2C2C]">
      {/* ── Marketplace Header ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F9F8F6]/80 backdrop-blur-md border-b border-stone-100">
        <div className="flex items-center justify-between px-6 md:px-12 py-6 max-w-[1600px] mx-auto">
          <div className="flex items-center gap-12">
            <span className="font-display text-2xl font-bold tracking-tighter uppercase italic">
              Studyo<span className="text-[#A79277]">.</span>space
            </span>
            
            <div className="hidden md:flex items-center gap-8">
              {["All Spaces", "Interior Design", "PGs", "Luxury Flats"].map((cat) => (
                <button key={cat} className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 hover:text-[#2C2C2C] transition-colors">
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-8">
            <Link href="/login" className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 hover:text-[#2C2C2C]">Sign in</Link>
            <Link href="/login" className="bg-[#2C2C2C] text-white text-[10px] uppercase tracking-[0.3em] font-bold px-6 py-3 rounded-xl hover:bg-[#A79277] transition-all">
              List Your Space
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-40 px-6 md:px-12 max-w-[1600px] mx-auto">
        {/* ── Hero / Filter Section ── */}
        <header className="mb-20">
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-8">
            Discover the most <br />
            <span className="italic font-light text-[#A79277]">extraordinary</span> spaces.
          </h1>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 relative">
              <input 
                type="text" 
                placeholder="Search by city or studio name..." 
                className="w-full bg-white border border-stone-100 p-5 pl-12 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-stone-100 transition-all"
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <button className="bg-white border border-stone-100 px-10 py-5 rounded-2xl text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-stone-50 transition-all">
              Filter: Any City
            </button>
          </div>
        </header>

        {/* ── Marketplace Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {portfolios.length > 0 ? (
            portfolios.map((item) => (
              <Link key={item.id} href={`/portfolio/${item.slug}`} className="group">
                <div className="bg-white rounded-[2.5rem] border border-stone-100 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-stone-200/50 hover:-translate-y-2">
                  <div className="aspect-[4/5] bg-stone-100 relative overflow-hidden">
                    <img 
                      src={item.featuredImage || "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000"} 
                      alt={item.studioName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute top-6 left-6 flex flex-col gap-2">
                      <span className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[8px] uppercase tracking-widest font-bold text-[#A79277]">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-display text-2xl font-bold tracking-tight group-hover:text-[#A79277] transition-colors">
                        {item.studioName}
                      </h3>
                      <div className="w-8 h-8 rounded-full bg-stone-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-stone-400">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      <span className="text-[10px] uppercase tracking-[0.2em] font-bold">
                        {item.locationAddress?.split(',').pop() || "Global"}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            /* Empty State / Demo Data for your Ad */
            [
              { name: "Atlas & Elm Interiors", cat: "Interior Design", city: "New York", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000" },
              { name: "The DUMBO Factory", cat: "Luxury Loft", city: "Brooklyn", img: "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=1000" },
              { name: "Vantari Studios", cat: "Interior Design", city: "Mumbai", img: "https://images.unsplash.com/photo-1616486341351-79b5aa94b6ca?q=80&w=1000" },
              { name: "The Oasis Villa", cat: "Luxury Stay", city: "Dubai", img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1000" },
            ].map((demo, i) => (
              <div key={i} className="group cursor-not-allowed opacity-60">
                <div className="bg-white rounded-[2.5rem] border border-stone-100 overflow-hidden">
                  <div className="aspect-[4/5] bg-stone-100 relative">
                    <img src={demo.img} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-stone-900/40 flex items-center justify-center">
                      <span className="bg-white px-4 py-2 rounded-lg text-[9px] uppercase tracking-widest font-bold">Claim Listing</span>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="font-display text-2xl font-bold tracking-tight mb-4">{demo.name}</h3>
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400">{demo.cat} • {demo.city}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="py-24 px-6 md:px-12 bg-[#1C1C1C] text-stone-600 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div>
            <span className="font-display text-3xl font-bold tracking-tighter text-stone-400 block mb-4 uppercase italic">Studyo<span className="text-[#A79277]">.</span>space</span>
            <p className="text-[9px] uppercase tracking-[0.4em] font-bold">The Marketplace for Extraordinary Spaces</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-4">
            <Link href="/login" className="text-[9px] uppercase tracking-[0.3em] font-bold hover:text-stone-300 transition-colors">Add Your Property</Link>
            <Link href="/login" className="text-[9px] uppercase tracking-[0.3em] font-bold hover:text-stone-300 transition-colors">Privacy</Link>
            <Link href="/login" className="text-[9px] uppercase tracking-[0.3em] font-bold hover:text-stone-300 transition-colors">Terms</Link>
          </div>

          <p className="text-[9px] uppercase tracking-widest opacity-40">
            © {new Date().getFullYear()} Studyo International
          </p>
        </div>
      </footer>
    </div>
  );
}
