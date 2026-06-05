import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#faf9f7]">
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <span className="font-display text-2xl font-semibold tracking-tight">Covio</span>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm text-stone-500 hover:text-stone-900 transition-colors">Sign in</Link>
          <Link href="/login" className="bg-stone-900 text-white text-sm px-5 py-2.5 rounded-xl hover:bg-stone-700 transition-all">Get Started</Link>
        </div>
      </nav>

      <section className="max-w-4xl mx-auto px-8 pt-28 pb-32 text-center">
        <p className="text-xs tracking-[0.25em] uppercase text-stone-400 mb-6">Portfolio Platform for Designers</p>
        <h1 className="font-display text-6xl md:text-7xl font-light leading-[1.05] text-stone-900 mb-8">
          Create your interior design<br /><em>portfolio in minutes</em>
        </h1>
        <p className="text-lg text-stone-500 max-w-xl mx-auto leading-relaxed mb-12">
          Showcase projects beautifully and win more clients. No code, no complexity — just elegant design presentation.
        </p>
        <Link href="/login" className="inline-flex items-center gap-2 bg-stone-900 text-white px-8 py-4 rounded-xl text-sm font-medium hover:bg-stone-700 transition-all">
          Get Started — It&apos;s Free
        </Link>
        <p className="text-xs text-stone-400 mt-4">No credit card required</p>
      </section>

      <section className="max-w-5xl mx-auto px-8 pb-28">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { num: "01", title: "Showcase Projects", desc: "Upload before & after images, write about your process, and let your work speak for itself." },
            { num: "02", title: "Professional Portfolio", desc: "Get a beautiful public portfolio page with a custom URL. Share it with clients instantly." },
            { num: "03", title: "Client Inquiries", desc: "Receive leads directly through your portfolio with a built-in contact form." },
          ].map((f) => (
            <div key={f.num} className="bg-white rounded-2xl border border-stone-100 p-8 shadow-sm hover:shadow-md transition-shadow">
              <span className="font-display text-4xl text-stone-200 font-light">{f.num}</span>
              <h3 className="font-display text-xl font-medium text-stone-900 mt-4 mb-2">{f.title}</h3>
              <p className="text-sm text-stone-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-stone-100 py-8 px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="font-display text-xl text-stone-400">Covio</span>
          <p className="text-xs text-stone-400">© {new Date().getFullYear()} Covio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}