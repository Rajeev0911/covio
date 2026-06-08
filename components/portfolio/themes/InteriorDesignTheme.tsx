import { LeadForm } from "@/components/forms/lead-form";
import { FaqAccordion } from "@/components/portfolio/faq-accordion";
import type { Portfolio, Project, Section, Testimonial, FooterLink, ProcessStep } from "@/types";

interface ThemeProps {
  portfolio: Portfolio & {
    projects: Project[];
    sections: Section[];
    testimonials: Testimonial[];
    faqs: any[];
    footerLinks: FooterLink[];
    processSteps: ProcessStep[];
  };
}

export function InteriorDesignTheme({ portfolio }: ThemeProps) {
  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#2C2C2C]">
      {/* ── Sticky Navigation ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 bg-[#F9F8F6]/80 backdrop-blur-md border-b border-stone-100/60">
        <span className="font-display text-xl font-bold tracking-tight">
          {portfolio.studioName}
        </span>
        <div className="flex items-center gap-8">
          {portfolio.instagram && (
            <a
              href={portfolio.instagram.startsWith("http") ? portfolio.instagram : `https://${portfolio.instagram}`}
              target="_blank"
              className="text-[9px] uppercase tracking-[0.4em] font-bold text-stone-400 hover:text-[#A79277] transition-colors"
            >
              Instagram
            </a>
          )}
          {portfolio.linkedin && (
            <a
              href={portfolio.linkedin.startsWith("http") ? portfolio.linkedin : `https://${portfolio.linkedin}`}
              target="_blank"
              className="text-[9px] uppercase tracking-[0.4em] font-bold text-stone-400 hover:text-[#A79277] transition-colors"
            >
              LinkedIn
            </a>
          )}
          {portfolio.whatsapp && (
            <a
              href={`https://wa.me/${portfolio.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              className="text-[9px] uppercase tracking-[0.4em] font-bold bg-[#2C2C2C] text-white px-5 py-2.5 hover:bg-[#A79277] transition-colors"
            >
              Get in Touch
            </a>
          )}
        </div>
      </nav>

      {/* ── Hero Header ── */}
      <header className="relative min-h-screen flex flex-col justify-end px-6 md:px-16 pb-20 pt-40 overflow-hidden">
        {/* Featured / Hero image (if set by owner) */}
        {portfolio.featuredImage && (
          <>
            <img
              src={portfolio.featuredImage}
              alt={`${portfolio.studioName} hero`}
              className="absolute inset-0 w-full h-full object-cover -z-20"
            />
            <div className="absolute inset-0 bg-[#F9F8F6]/75 -z-10" />
          </>
        )}

        {/* Large ghost text background */}
        <div className="absolute top-1/2 -translate-y-1/2 right-0 font-display text-[22vw] font-bold text-black/[0.025] select-none pointer-events-none leading-none uppercase italic whitespace-nowrap">
          {portfolio.studioName}
        </div>

        {/* Decorative top-left line */}
        <div className="absolute top-32 left-6 md:left-16 flex items-center gap-4">
          <div className="h-[1px] w-16 bg-[#A79277]" />
          <span className="text-[9px] uppercase tracking-[0.6em] text-[#A79277] font-bold" suppressHydrationWarning>
            Est. {new Date().getFullYear() - 5}
          </span>
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto w-full">
          <h1 className="font-display text-[14vw] md:text-[11vw] font-bold leading-[0.82] tracking-tighter mb-16">
            {portfolio.studioName}
            <span className="text-[#A79277]">.</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end border-t border-stone-200 pt-12">
            <div className="md:col-span-6">
              <p className="font-display text-2xl md:text-3xl leading-snug italic text-[#666]">
                &ldquo;{portfolio.bio}&rdquo;
              </p>
            </div>
            <div className="md:col-span-6 flex justify-end">
              <a
                href="#contact"
                className="inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.35em] font-bold text-[#2C2C2C] hover:text-[#A79277] transition-colors group"
              >
                <span>Explore Work</span>
                <svg width="40" height="1" viewBox="0 0 40 1" className="group-hover:w-16 transition-all duration-300">
                  <line x1="0" y1="0.5" x2="40" y2="0.5" stroke="currentColor" strokeWidth="1"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ── Marquee Divider ── */}
      <div className="bg-[#2C2C2C] text-[#F9F8F6] py-5 overflow-hidden whitespace-nowrap">
        <div className="flex gap-0 animate-[marquee_20s_linear_infinite]" style={{ width: "max-content" }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="text-[10px] uppercase tracking-[0.5em] font-bold mx-12 opacity-40">
              Interior Design &nbsp;·&nbsp; Architecture &nbsp;·&nbsp; Space Planning &nbsp;·&nbsp; {portfolio.studioName}
            </span>
          ))}
        </div>
      </div>

      {/* ── Custom Narrative Sections ── */}
      {portfolio.sections.length > 0 && (
        <section className="px-6 md:px-16 max-w-[1600px] mx-auto py-40">
          <div className="flex flex-col gap-40">
            {portfolio.sections.map((section: Section, idx: number) => (
              <div
                key={section.id}
                className={`grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center ${idx % 2 !== 0 ? "" : ""}`}
              >
                {/* Image */}
                <div className={`relative group overflow-hidden ${idx % 2 !== 0 ? "md:order-last" : ""}`}>
                  {section.image ? (
                    <>
                      <div className="absolute top-6 left-6 z-10 bg-white/90 backdrop-blur-sm px-4 py-2 text-[8px] uppercase tracking-[0.5em] font-bold text-[#A79277]">
                        {section.title}
                      </div>
                      <img
                        src={section.image}
                        alt={section.title}
                        className="w-full aspect-[3/4] object-cover transition-transform duration-1000 scale-105 group-hover:scale-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                    </>
                  ) : (
                    <div className="aspect-[3/4] bg-stone-100 flex items-center justify-center border border-stone-200">
                      <span className="font-display italic text-stone-300 text-2xl">Atmosphere {idx + 1}</span>
                    </div>
                  )}
                </div>

                {/* Text */}
                <div className="flex flex-col gap-8">
                  <span className="text-[9px] uppercase tracking-[0.7em] text-[#A79277] font-bold">
                    Chapter {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-5xl md:text-6xl font-bold leading-[0.9] tracking-tight">
                    {section.title}
                  </h2>
                  <div className="h-[1px] w-16 bg-[#A79277]" />
                  <p className="text-[#666] text-lg leading-relaxed whitespace-pre-wrap font-medium">
                    {section.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Design Process ── */}
      {portfolio.processSteps.length > 0 && (
        <section className="py-40 px-6 md:px-16 bg-white overflow-hidden">
          <div className="max-w-[1400px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
              <div className="max-w-2xl">
                <span className="text-[10px] uppercase tracking-[0.7em] text-[#A79277] mb-6 block font-bold">The Journey</span>
                <h2 className="font-display text-7xl md:text-8xl font-bold tracking-tighter leading-[0.85]">
                  How We<br />Create<span className="text-[#A79277]">.</span>
                </h2>
              </div>
              <p className="max-w-xs text-sm text-stone-400 leading-relaxed font-medium uppercase tracking-widest">
                A methodical approach to turning your vision into a living masterpiece.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {portfolio.processSteps.map((step, idx) => (
                <div key={step.id} className="relative group p-10 bg-[#F9F8F6] border border-stone-100 hover:border-[#A79277]/30 transition-all duration-500">
                  <div className="absolute -top-6 -left-4 font-display text-8xl font-bold text-black/[0.03] select-none pointer-events-none group-hover:text-[#A79277]/10 transition-colors">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <div className="relative z-10">
                    <span className="text-[9px] uppercase tracking-[0.4em] text-[#A79277] font-bold mb-6 block">Phase {idx + 1}</span>
                    <h3 className="font-display text-2xl font-bold mb-6 tracking-tight text-[#2C2C2C]">{step.title}</h3>
                    <p className="text-stone-500 text-sm leading-relaxed font-medium">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Projects / Works Showcase ── */}
      {portfolio.projects.length > 0 && (
        <section className="bg-[#1C1C1C] text-[#F9F8F6] py-40 px-6 md:px-16">
          <div className="max-w-[1600px] mx-auto">

            {/* Section header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 pb-12 border-b border-white/10 gap-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.7em] text-[#A79277] mb-4 block font-bold">
                  Selected Works
                </span>
                <h2 className="font-display text-7xl md:text-9xl font-bold tracking-tighter leading-[0.85]">
                  Projects<span className="text-white/10">.</span>
                </h2>
              </div>
              <p className="hidden md:block max-w-xs text-sm text-stone-400 leading-relaxed tracking-wide">
                Every project is a dialogue between space and soul — refined through materials, light, and intention.
              </p>
            </div>

            {/* Projects list */}
            <div className="flex flex-col">
              {portfolio.projects.map((project: Project, idx: number) => (
                <div key={project.id} className="group border-b border-white/10 py-20 first:pt-0">
                  {/* Index + title */}
                  <div className="flex items-baseline gap-6 mb-16">
                    <span className="font-display text-[#A79277] text-sm font-bold tracking-widest">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
                      {project.title}
                    </h3>
                    <div className="flex-1 h-[1px] bg-white/10 ml-4 hidden md:block" />
                    {project.year && (
                      <span className="hidden md:block text-[10px] uppercase tracking-widest text-stone-500 font-bold">
                        {project.year}
                      </span>
                    )}
                  </div>

                  {/* Before / After image pair */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 mb-12 overflow-hidden">
                    {project.beforeImage && (
                      <div className="relative overflow-hidden">
                        <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-sm px-3 py-1.5 text-[8px] uppercase tracking-[0.5em] font-bold text-stone-300">
                          Before
                        </div>
                        <img
                          src={project.beforeImage}
                          alt={`${project.title} — before`}
                          className="w-full aspect-[16/10] object-cover opacity-75 group-hover:opacity-90 transition-opacity duration-700 group-hover:scale-[1.02] scale-100 transition-transform duration-1000"
                        />
                      </div>
                    )}
                    {project.afterImage && (
                      <div className="relative overflow-hidden">
                        <div className="absolute top-4 left-4 z-10 bg-[#A79277]/90 backdrop-blur-sm px-3 py-1.5 text-[8px] uppercase tracking-[0.5em] font-bold text-white">
                          After
                        </div>
                        <img
                          src={project.afterImage}
                          alt={`${project.title} — after`}
                          className="w-full aspect-[16/10] object-cover group-hover:scale-[1.02] scale-100 transition-transform duration-1000"
                        />
                      </div>
                    )}
                  </div>

                  {/* Specs grid */}
                  <div className="flex flex-wrap gap-x-16 gap-y-6 border-t border-white/10 pt-10">
                    {[
                      { label: "Location", val: project.location },
                      { label: "Area", val: project.area },
                      { label: "Services", val: project.services },
                      { label: "Budget", val: project.budgetRange },
                    ]
                      .filter((s) => s.val)
                      .map((spec) => (
                        <div key={spec.label}>
                          <p className="text-[8px] uppercase tracking-[0.5em] text-[#A79277] font-bold mb-2">
                            {spec.label}
                          </p>
                          <p className="text-xs font-medium tracking-widest uppercase text-stone-300">
                            {spec.val}
                          </p>
                        </div>
                      ))}

                    {project.customFields && Object.entries(project.customFields as Record<string, string>).map(([label, val]) => (
                      <div key={label}>
                        <p className="text-[8px] uppercase tracking-[0.5em] text-[#A79277] font-bold mb-2">
                          {label}
                        </p>
                        <p className="text-xs font-medium tracking-widest uppercase text-stone-300">
                          {val}
                        </p>
                      </div>
                    ))}
                    {project.overview && (
                      <div className="w-full mt-6">
                        <p className="font-display text-xl italic text-stone-400 border-l border-[#A79277]/40 pl-8 max-w-2xl leading-snug">
                          &ldquo;{project.overview}&rdquo;
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Testimonials ── */}
      {portfolio.testimonials.length > 0 && (
        <section className="py-40 px-6 md:px-16 bg-white">
          <div className="max-w-[1600px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-20">
              {/* Sticky label */}
              <div className="md:col-span-4">
                <div className="sticky top-28">
                  <span className="text-[9px] uppercase tracking-[0.7em] text-[#A79277] mb-6 block font-bold">
                    Voices
                  </span>
                  <h2 className="font-display text-6xl md:text-7xl font-bold tracking-tighter leading-none mb-8">
                    What Clients<br />Say.
                  </h2>
                  <div className="h-[2px] w-16 bg-[#A79277]" />
                </div>
              </div>

              {/* Testimonial cards */}
              <div className="md:col-span-8 flex flex-col gap-20">
                {portfolio.testimonials.map((t: Testimonial) => (
                  <div
                    key={t.id}
                    className="bg-[#F9F8F6] p-10 md:p-16 border border-stone-100 hover:border-[#A79277]/30 transition-colors duration-500 group"
                  >
                    {/* Quote icon */}
                    <svg
                      fill="#A79277"
                      viewBox="0 0 24 24"
                      className="w-8 h-8 mb-8 opacity-30 group-hover:opacity-60 transition-opacity"
                    >
                      <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 8.89543 14.017 10V11H12.017V10C12.017 7.79086 13.8079 6 16.017 6H19.017C20.6739 6 22.017 7.34315 22.017 9V15C22.017 16.6569 20.6739 18 19.017 18H17.017V21H14.017ZM2.017 21L2.017 18C2.017 16.8954 2.91243 16 4.017 16H7.017C7.56928 16 8.017 15.5523 8.017 15V9C8.017 8.44772 7.56928 8 7.017 8H4.017C2.91243 8 2.017 8.89543 2.017 10V11H0.017V10C0.017 7.79086 1.80787 6 4.017 6H7.017C8.67386 6 10.017 7.34315 10.017 9V15C10.017 16.6569 8.67386 18 7.017 18H5.017V21H2.017Z" />
                    </svg>

                    <p className="font-display text-2xl md:text-3xl leading-snug text-[#333] mb-12 italic">
                      &ldquo;{t.content}&rdquo;
                    </p>

                    <div className="flex items-center gap-5 border-t border-stone-200 pt-8">
                      {t.image && (
                        <img
                          src={t.image}
                          className="w-14 h-14 rounded-full object-cover ring-2 ring-[#A79277]/20"
                          alt={t.clientName}
                        />
                      )}
                      <div>
                        <h4 className="font-bold text-sm tracking-tight">{t.clientName}</h4>
                        {t.clientRole && (
                          <p className="text-[10px] text-[#A79277] uppercase tracking-widest mt-1 font-bold">
                            {t.clientRole}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ Accordion ── */}
      {portfolio.faqs.length > 0 && (
        <section className="py-40 px-6 md:px-16 bg-[#F9F8F6] border-t border-stone-100">
          <div className="max-w-4xl mx-auto">
            <div className="mb-20">
              <span className="text-[9px] uppercase tracking-[0.7em] text-[#A79277] mb-6 block font-bold">
                FAQ
              </span>
              <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter leading-none">
                Frequently Asked.
              </h2>
            </div>
            <FaqAccordion faqs={portfolio.faqs} />
          </div>
        </section>
      )}

      {/* ── Map / Location Section ── */}
      {portfolio.locationAddress && (
        <section className="bg-[#F9F8F6] py-40 px-6 md:px-16 border-t border-stone-100">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-20 items-center">
              <div className="md:col-span-4">
                <span className="text-[10px] uppercase tracking-[0.7em] text-[#A79277] mb-6 block font-bold">Location</span>
                <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tighter leading-none mb-10">Visit Our<br />Studio.</h2>
                <div className="h-[1px] w-16 bg-[#A79277] mb-10" />
                <p className="text-[#2C2C2C] text-lg font-bold mb-4 uppercase tracking-widest">{portfolio.studioName}</p>
                <p className="text-stone-500 text-sm leading-relaxed max-w-xs mb-10 font-medium">
                  {portfolio.locationAddress}
                </p>
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(portfolio.locationAddress)}`}
                  target="_blank"
                  className="inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold text-[#A79277] hover:text-[#2C2C2C] transition-colors"
                >
                  Get Directions
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                </a>
              </div>
              <div className="md:col-span-8">
                <div className="h-[500px] w-full bg-stone-200 grayscale contrast-125 border border-stone-100 shadow-2xl relative group overflow-hidden">
                  <iframe
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(portfolio.locationAddress)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                    className="opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Contact / Lead Form ── */}
      <section id="contact" className="bg-[#1C1C1C] text-[#F9F8F6] py-40 px-6 md:px-16">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
          {/* Left copy */}
          <div>
            <span className="text-[9px] uppercase tracking-[0.7em] text-[#A79277] mb-8 block font-bold">
              New Projects
            </span>
            <h2 className="font-display text-6xl md:text-8xl font-bold tracking-tighter leading-[0.85] mb-8">
              Let&apos;s Begin<br />
              Together<span className="text-[#A79277]">.</span>
            </h2>
            <p className="text-stone-400 text-base leading-relaxed max-w-sm font-light">
              Every great space starts with a conversation. Tell us about your vision and we&apos;ll bring it to life.
            </p>

            {/* Social links below copy */}
            <div className="mt-16 flex flex-col gap-4">
              {portfolio.instagram && (
                <a
                  href={portfolio.instagram.startsWith("http") ? portfolio.instagram : `https://${portfolio.instagram}`}
                  target="_blank"
                  className="flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold text-stone-500 hover:text-[#A79277] transition-colors group"
                >
                  <span className="w-6 h-[1px] bg-current" />
                  Instagram
                </a>
              )}
              {portfolio.linkedin && (
                <a
                  href={portfolio.linkedin.startsWith("http") ? portfolio.linkedin : `https://${portfolio.linkedin}`}
                  target="_blank"
                  className="flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold text-stone-500 hover:text-[#A79277] transition-colors"
                >
                  <span className="w-6 h-[1px] bg-current" />
                  LinkedIn
                </a>
              )}
            </div>
          </div>

          {/* Right form */}
          <div className="bg-white/[0.04] p-10 md:p-14 border border-white/8 backdrop-blur-sm">
            <LeadForm portfolioId={portfolio.id} />
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-16 px-6 md:px-16 bg-[#111] text-stone-600 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <p
            className="font-display text-2xl font-bold tracking-tighter text-stone-500"
            suppressHydrationWarning
          >
            {portfolio.studioName}
          </p>

          {portfolio.footerLinks.length > 0 && (
            <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
              {portfolio.footerLinks.map((link: FooterLink) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  className="text-[9px] uppercase tracking-[0.35em] font-bold hover:text-stone-300 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}

          <p className="text-[9px] uppercase tracking-widest" suppressHydrationWarning>
            © {new Date().getFullYear()} {portfolio.studioName}
          </p>
        </div>
      </footer>

      {/* Marquee animation */}
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
