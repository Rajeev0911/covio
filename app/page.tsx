"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [waitlistError, setWaitlistError] = useState("");
  const [waitlistSuccess, setWaitlistSuccess] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const router = useRouter();

  const handleRedirect = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsRedirecting(true);
    const href = e.currentTarget.getAttribute("href");
    if (href) {
      router.push(href);
    }
  };

  const validateEmail = (email: string) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setWaitlistError("");
    
    if (!validateEmail(waitlistEmail)) {
      setWaitlistError("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: waitlistEmail }),
      });

      if (!res.ok) throw new Error("Failed to join");

      setWaitlistSuccess(true);
      setTimeout(() => {
        setIsWaitlistOpen(false);
        setWaitlistSuccess(false);
        setWaitlistEmail("");
      }, 3000);
    } catch (err) {
      setWaitlistError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#2C2C2C]">
      {/* ── Navigation ── */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-8 max-w-[1600px] mx-auto">
        <span className="font-display text-2xl font-bold tracking-tighter uppercase italic">Studyo<span className="text-[#A79277]">.</span></span>
        <div className="flex items-center gap-10">
          <Link href="/login" onClick={handleRedirect} className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 hover:text-[#2C2C2C] transition-colors">Sign in</Link>
          <Link href="/login" onClick={handleRedirect} className="bg-[#2C2C2C] text-white text-[10px] uppercase tracking-[0.3em] font-bold px-8 py-4 rounded-xl hover:bg-[#A79277] transition-all shadow-lg shadow-stone-200 flex items-center gap-2">
            {isRedirecting ? (
              <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : null}
            Start Free
          </Link>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section className="relative pt-20 pb-40 px-6 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-40 right-[-10%] w-[50%] h-[50%] bg-[#A79277]/5 rounded-full blur-[120px] -z-10" />
        
        <div className="max-w-[1200px] mx-auto text-center">
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-white border border-stone-100 rounded-full shadow-sm mb-12 animate-fade-in">
            <span className="w-1.5 h-1.5 bg-[#A79277] rounded-full animate-pulse" />
            <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-stone-400">The New Standard for Interior Portfolios</span>
          </div>
          
          <h1 className="font-display text-[12vw] md:text-[8vw] lg:text-[7vw] font-bold leading-[0.85] tracking-tighter mb-12">
            Show the <span className="italic font-light text-[#A79277]">Soul</span><br />
            Behind the Space<span className="text-[#A79277]">.</span>
          </h1>
          
          <p className="max-w-xl mx-auto text-lg md:text-xl text-stone-500 font-medium leading-relaxed mb-16 px-4">
            A specialized portfolio builder for interior designers to present transformations, design processes, and studio narratives with high-end precision.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Link href="/login" onClick={handleRedirect} className="w-full md:w-auto bg-[#2C2C2C] text-white px-16 py-6 text-[11px] uppercase tracking-[0.3em] font-bold rounded-2xl hover:bg-[#A79277] transition-all shadow-2xl shadow-stone-300 transform hover:-translate-y-1 flex items-center justify-center gap-3">
              {isRedirecting ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : null}
              Create My Portfolio
            </Link>
            <a href="/portfolio/demo-studio" target="_blank" className="text-[11px] uppercase tracking-[0.3em] font-bold text-stone-400 hover:text-[#2C2C2C] transition-colors flex items-center gap-3">
              View Demo Studio
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>
        </div>
      </section>

      {/* ── Feature Showcase ── */}
      <section className="py-40 bg-white border-y border-stone-100">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
            <div className="lg:col-span-5">
              <span className="text-[10px] uppercase tracking-[0.7em] text-[#A79277] font-bold mb-8 block">Built for Excellence</span>
              <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tighter leading-none mb-10">
                Beyond just<br />a Gallery.
              </h2>
              <p className="text-stone-500 text-lg leading-relaxed mb-12 font-medium">
                Standard website builders are too generic. Studyo is engineered with the specific workflow of a high-end interior studio in mind.
              </p>
              
              <div className="space-y-10">
                {[
                  { title: "Transformation Engine", desc: "Showcase Before/After comparisons that highlight the architectural impact of your work." },
                  { title: "Design Process Timeline", desc: "Educate clients on your workflow—from Initial Discovery to the Final Reveal." },
                  { title: "Studio Identity", desc: "Integrated office locations with maps and lead forms designed to filter high-value commissions." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full border border-[#A79277]/30 flex items-center justify-center text-[10px] font-bold text-[#A79277]">
                      0{i+1}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm tracking-tight mb-2 uppercase">{item.title}</h4>
                      <p className="text-sm text-stone-400 leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative p-4 md:p-8 bg-[#F9F8F6] rounded-[3rem] border border-stone-100 shadow-inner group">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#A79277]/10 to-transparent rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <img 
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000" 
                  alt="Interface Preview" 
                  className="rounded-[2.5rem] shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-1000"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing / Access ── */}
      <section className="py-40 px-6 bg-[#F9F8F6]">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center mb-24">
            <span className="text-[10px] uppercase tracking-[0.7em] text-[#A79277] font-bold mb-6 block">Pricing</span>
            <h2 className="font-display text-6xl md:text-7xl font-bold tracking-tighter leading-none mb-8">
              Early Access<span className="text-[#A79277]">.</span>
            </h2>
            <p className="text-stone-400 text-sm uppercase tracking-widest font-bold">Free for our first 500 designers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Free Plan */}
            <div className="bg-white p-12 rounded-[3rem] border border-stone-100 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-300">Free</span>
              </div>
              <h3 className="font-display text-4xl font-bold mb-10 tracking-tight">Essential</h3>
              <ul className="space-y-6 mb-16">
                {["3 Managed Projects", "Design Process Timeline", "Standard Studyo URL", "Basic Contact Form", "Office Map Section"].map((f) => (
                  <li key={f} className="flex items-center gap-4 text-xs font-bold text-stone-500 uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 bg-[#A79277] rounded-full" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/login" onClick={handleRedirect} className="block w-full text-center border-2 border-stone-100 py-5 rounded-2xl text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 hover:border-[#2C2C2C] hover:text-[#2C2C2C] transition-all flex items-center justify-center gap-2">
                {isRedirecting ? (
                  <span className="w-3 h-3 border-2 border-stone-400 border-t-stone-800 rounded-full animate-spin" />
                ) : null}
                Get Started
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="bg-[#2C2C2C] p-12 rounded-[3rem] shadow-2xl shadow-stone-200 relative overflow-hidden group transform md:scale-105">
              <div className="absolute top-0 right-0 p-8">
                <span className="bg-[#A79277] text-white text-[8px] uppercase tracking-[0.3em] font-bold px-4 py-2 rounded-full shadow-lg">Coming Soon</span>
              </div>
              <h3 className="font-display text-4xl font-bold text-white mb-10 tracking-tight italic">Professional</h3>
              <ul className="space-y-6 mb-16">
                {["Unlimited Masterpieces", "Custom Brand Domain", "Auto-Sync Instagram Feed", "Priority Lead Curation", "Remove Studyo Branding"].map((f) => (
                  <li key={f} className="flex items-center gap-4 text-xs font-bold text-stone-400 uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 bg-[#A79277] rounded-full shadow-[0_0_8px_#A79277]" />
                    {f}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => setIsWaitlistOpen(true)}
                className="block w-full text-center bg-white/10 border border-white/5 py-5 rounded-2xl text-[10px] uppercase tracking-[0.3em] font-bold text-white hover:bg-white/20 transition-all"
              >
                Waitlist Only
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-24 px-6 md:px-12 bg-[#1C1C1C] text-stone-600 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div>
            <span className="font-display text-3xl font-bold tracking-tighter text-stone-400 block mb-4 uppercase italic">Studyo<span className="text-[#A79277]">.</span></span>
            <p className="text-[9px] uppercase tracking-[0.4em] font-bold">The Designer&apos;s Sanctuary</p>
          </div>
          
          <p className="text-[9px] uppercase tracking-widest opacity-40">
            © {new Date().getFullYear()} Studyo Studio & Architecture
          </p>
        </div>
      </footer>

      {/* ── Waitlist Modal ── */}
      {isWaitlistOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm" onClick={() => setIsWaitlistOpen(false)} />
          <div className="relative w-full max-w-md bg-white rounded-[2.5rem] p-12 shadow-2xl animate-fade-in">
            <button onClick={() => setIsWaitlistOpen(false)} className="absolute top-8 right-8 text-stone-400 hover:text-stone-900 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
            
            <div className="text-center">
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#A79277] font-bold mb-6 block">Premium Access</span>
              <h2 className="font-display text-4xl font-bold mb-6 tracking-tight">Join the Waitlist<span className="text-[#A79277]">.</span></h2>
              <p className="text-stone-500 text-sm leading-relaxed mb-10 font-medium">Be the first to access professional features like Custom Domains and Instagram Sync.</p>
              
              {waitlistSuccess ? (
                <div className="bg-stone-50 py-10 rounded-2xl animate-fade-in">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#A79277] font-bold">You&apos;re on the list! ✓</span>
                </div>
              ) : (
                <form onSubmit={handleWaitlistSubmit} className="flex flex-col gap-4">
                  <div className="relative">
                    <input 
                      type="email"
                      value={waitlistEmail}
                      onChange={(e) => setWaitlistEmail(e.target.value)}
                      placeholder="Enter your email"
                      className={`w-full bg-stone-50 p-5 rounded-2xl text-sm font-bold outline-none transition-all ${waitlistError ? 'ring-2 ring-rose-100' : 'focus:ring-2 focus:ring-stone-100'}`}
                      required
                    />
                    {waitlistError && <p className="text-[10px] text-rose-500 font-bold mt-2 text-left px-4">{waitlistError}</p>}
                  </div>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#2C2C2C] text-white py-5 rounded-2xl text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-[#A79277] transition-all shadow-xl shadow-stone-100 flex items-center justify-center gap-3"
                  >
                    {isSubmitting ? (
                      <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : null}
                    Join the Waitlist
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Marquee animation */}
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}