"use client";

import { useRef, useState } from "react";
import { upsertPortfolio } from "@/actions/portfolio";
import type { Portfolio } from "@/types";

export function ProfileForm({ portfolio }: { portfolio: Portfolio | null }) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [category, setCategory] = useState(portfolio?.category ?? "Interior Design");
  const [featuredImage, setFeaturedImage] = useState(portfolio?.featuredImage ?? "");
  const [uploadingHero, setUploadingHero] = useState(false);
  const [heroProgress, setHeroProgress] = useState(0);
  const heroInputRef = useRef<HTMLInputElement>(null);

  async function handleHeroUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) { alert("File too large (max 10MB)"); return; }
    setUploadingHero(true);
    setHeroProgress(0);
    const interval = setInterval(() => setHeroProgress(p => p >= 90 ? 90 : p + 10), 200);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: reader.result }),
        });
        if (!res.ok) { const d = await res.json(); throw new Error(d.error || "Upload failed"); }
        const data = await res.json();
        if (data.url) { setHeroProgress(100); setFeaturedImage(data.url); }
      } catch (err: any) {
        alert(err.message || "Failed to upload image.");
      } finally {
        clearInterval(interval);
        setTimeout(() => { setUploadingHero(false); setHeroProgress(0); }, 500);
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const form = e.currentTarget;
    const data = {
      studioName: (form.elements.namedItem("studioName") as HTMLInputElement).value,
      category: (form.elements.namedItem("category") as HTMLSelectElement).value,
      subCategory: (form.elements.namedItem("subCategory") as HTMLSelectElement)?.value || "",
      bio: (form.elements.namedItem("bio") as HTMLTextAreaElement).value,
      instagram: (form.elements.namedItem("instagram") as HTMLInputElement).value,
      linkedin: (form.elements.namedItem("linkedin") as HTMLInputElement).value,
      whatsapp: (form.elements.namedItem("whatsapp") as HTMLInputElement).value,
      locationAddress: (form.elements.namedItem("locationAddress") as HTMLInputElement).value,
      featuredImage: featuredImage || undefined,
    };
    try {
      await upsertPortfolio(data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-[2.5rem] border border-slate-100 p-12 flex flex-col gap-10 shadow-sm">
      <div className="flex flex-col gap-2">
        <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">Studio Name *</label>
        <input
          name="studioName"
          defaultValue={portfolio?.studioName ?? ""}
          required
          placeholder="e.g. My Design Studio"
          className="w-full border-b border-slate-100 py-3 text-sm text-slate-900 outline-none focus:border-slate-800 transition-all font-medium bg-transparent"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">Space Type *</label>
        <select
          name="category"
          defaultValue={portfolio?.category ?? "Interior Design"}
          required
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border-b border-slate-100 py-3 text-sm text-slate-900 outline-none focus:border-slate-800 transition-all font-medium bg-transparent appearance-none"
        >
          <option value="Interior Design">Interior Design</option>
          <option value="PG">PG</option>
          <option value="Flat">Flat</option>
        </select>
      </div>

      {category === "PG" && (
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">PG Type *</label>
          <select
            name="subCategory"
            defaultValue={portfolio?.subCategory ?? "Co-living"}
            required
            className="w-full border-b border-slate-100 py-3 text-sm text-slate-900 outline-none focus:border-slate-800 transition-all font-medium bg-transparent appearance-none"
          >
            <option value="Co-living">Co-living</option>
            <option value="Gents">Gents</option>
            <option value="Ladies">Ladies</option>
          </select>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">About My Style (Design Philosophy)</label>
        <textarea
          name="bio"
          defaultValue={portfolio?.bio ?? ""}
          rows={5}
          placeholder="Tell people about your vision and style..."
          className="w-full border-b border-slate-100 py-3 text-sm text-slate-900 outline-none focus:border-slate-800 transition-all resize-none font-medium bg-transparent"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
        {[
          { name: "instagram", placeholder: "link to instagram", label: "Instagram" },
          { name: "linkedin", placeholder: "link to linkedin", label: "LinkedIn" },
          { name: "whatsapp", placeholder: "whatsapp number", label: "WhatsApp" },
          { name: "locationAddress", placeholder: "e.g. 123 Design St, Mumbai", label: "Studio Address" },
        ].map((f) => (
          <div key={f.name} className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">{f.label}</label>
            <input
              name={f.name}
              defaultValue={(portfolio as unknown as Record<string, string | null | undefined>)?.[f.name] ?? ""}
              placeholder={f.placeholder}
              className="w-full border-b border-slate-100 py-3 text-sm text-slate-900 outline-none focus:border-slate-800 transition-all font-medium bg-transparent"
            />
          </div>
        ))}
      </div>

      {/* ── Hero Image (Optional) ── */}
      <div className="flex flex-col gap-4 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold block">Hero / Banner Image <span className="normal-case tracking-normal text-slate-300">(optional)</span></label>
            <p className="text-[10px] text-slate-300 mt-1">Used as the main hero background image on your public portfolio page.</p>
          </div>
          {featuredImage && (
            <button type="button" onClick={() => setFeaturedImage("")} className="text-[10px] text-rose-400 hover:text-rose-600 font-bold uppercase tracking-widest transition-colors">Remove</button>
          )}
        </div>

        {featuredImage ? (
          <div className="relative group rounded-2xl overflow-hidden shadow-sm h-52">
            <img src={featuredImage} alt="Hero preview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all" />
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-[9px] uppercase tracking-widest font-bold text-slate-700 px-3 py-1 rounded-full">Hero Image Set ✓</div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => heroInputRef.current?.click()}
            disabled={uploadingHero}
            className="w-full h-36 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-3 hover:border-slate-400 hover:bg-slate-50 transition-all group disabled:opacity-60"
          >
            {uploadingHero ? (
              <>
                <div className="w-32 h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-800 rounded-full transition-all duration-300" style={{ width: `${heroProgress}%` }} />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Uploading {heroProgress}%</span>
              </>
            ) : (
              <>
                <svg className="w-8 h-8 text-slate-300 group-hover:text-slate-500 transition-colors" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5M21 7.5H3M15.75 7.5a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" /></svg>
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold group-hover:text-slate-600">Click to Upload Hero Image</span>
                <span className="text-[9px] text-slate-300">JPG, PNG, WEBP — max 10MB</span>
              </>
            )}
          </button>
        )}
        <input ref={heroInputRef} type="file" accept="image/*" className="hidden" onChange={handleHeroUpload} />
      </div>

      {error && <p className="text-[10px] uppercase tracking-widest text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="self-start bg-slate-800 text-white text-[10px] uppercase tracking-[0.2em] px-12 py-4 rounded-xl hover:bg-slate-900 transition-all disabled:opacity-50 font-bold"
      >
        {saving ? "Saving..." : saved ? "Saved ✓" : "Save Changes"}
      </button>
    </form>
  );
}
