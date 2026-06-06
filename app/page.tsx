import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#faf9f6]">
      {/* Sophisticated Header */}
      <nav className="flex items-center justify-between px-10 py-8 max-w-[1400px] mx-auto border-b border-stone-100/50">
        <span className="font-display text-3xl font-medium tracking-tighter text-[#1a1817]">Covio</span>
        <div className="flex items-center gap-10">
          <Link href="/login" className="text-xs uppercase tracking-[0.2em] text-stone-400 hover:text-stone-900 transition-luxury">Sign in</Link>
          <Link href="/login" className="bg-[#1a1817] text-white text-[11px] uppercase tracking-[0.2em] px-8 py-3.5 rounded-none hover:bg-stone-800 transition-luxury">
            Reserve your slug
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-10 pt-40 pb-48 text-center">
        <div className="inline-block px-4 py-1.5 border border-stone-200 rounded-full text-[10px] uppercase tracking-[0.3em] text-stone-400 mb-10 animate-fade-in">
          Established in 2026 — Portfolio Excellence
        </div>
        <h1 className="font-display text-7xl md:text-8xl font-light leading-[0.95] text-[#1a1817] mb-12 tracking-tight">
          Curating the <span className="italic">extraordinary</span><br />in every project.
        </h1>
        <p className="text-base text-stone-500 max-w-lg mx-auto leading-relaxed mb-16 font-light tracking-wide">
          An exclusive platform for interior designers and architects to showcase high-concept transformations through elegant before & after narratives.
        </p>
        <div className="flex flex-col items-center gap-4">
          <Link href="/login" className="inline-flex items-center bg-[#1a1817] text-white px-12 py-5 text-[11px] uppercase tracking-[0.25em] hover:bg-stone-800 transition-luxury shadow-xl shadow-stone-200">
            Begin your journey
          </Link>
          <span className="text-[10px] text-stone-400 uppercase tracking-widest mt-2">Free membership for early adopters</span>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-white py-40 border-y border-stone-100/50">
        <div className="max-w-6xl mx-auto px-10 grid md:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#c5a358] mb-6 block font-medium">Philosophy</span>
            <h2 className="font-display text-5xl font-light leading-tight mb-8">Beyond presentation.<br />A tribute to your craft.</h2>
            <p className="text-stone-500 leading-relaxed font-light text-lg">
              We believe every space tells a story. Covio provides the silent, sophisticated canvas your work deserves—focusing on clarity, contrast, and high-impact visual storytelling.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] bg-[#faf9f6] rounded-sm overflow-hidden border border-stone-100">
              <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000')] bg-cover bg-center grayscale opacity-80 hover:grayscale-0 transition-luxury duration-1000" />
            </div>
            <div className="aspect-[3/4] bg-[#faf9f6] rounded-sm mt-12 overflow-hidden border border-stone-100">
              <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1616486341353-c5833cdb1fa2?q=80&w=2000')] bg-cover bg-center grayscale opacity-80 hover:grayscale-0 transition-luxury duration-1000" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-[1400px] mx-auto px-10 py-40">
        <div className="grid md:grid-cols-3 gap-20">
          {[
            { num: "I", title: "Visual Narrative", desc: "Our 'Before & After' engine is designed to highlight the transformative power of your design vision." },
            { num: "II", title: "Signature Domain", desc: "Claim your bespoke portfolio URL and present a unified brand identity to discerning clients." },
            { num: "III", title: "Lead Curation", desc: "Not just a portfolio, but a bridge to your next major commission with integrated inquiry management." },
          ].map((f) => (
            <div key={f.num} className="group cursor-default">
              <span className="font-display text-xs text-[#c5a358] font-medium tracking-[0.3em] mb-6 block">{f.num}</span>
              <h3 className="font-display text-2xl font-light text-[#1a1817] mb-6 tracking-wide transition-luxury">{f.title}</h3>
              <p className="text-sm text-stone-500 leading-relaxed font-light tracking-wide">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1817] text-white py-24 px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-center md:text-left">
            <span className="font-display text-4xl tracking-tighter mb-4 block">Covio</span>
            <p className="text-xs text-stone-500 uppercase tracking-[0.3em] font-light">The Designer&apos;s Sanctuary</p>
          </div>
          <div className="flex gap-16 text-[10px] uppercase tracking-[0.2em] text-stone-400">
            <Link href="/login" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/login" className="hover:text-white transition-colors">Terms</Link>
            <Link href="mailto:contact@covio.app" className="hover:text-white transition-colors">Contact</Link>
          </div>
          <p className="text-[10px] text-stone-600 uppercase tracking-widest">© {new Date().getFullYear()} Covio Studio.</p>
        </div>
      </footer>
    </div>
  );
}