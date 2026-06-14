"use client";

import { useRef, useState } from "react";
import { upsertPortfolio } from "@/actions/portfolio";
import type { Portfolio } from "@/types";
import { 
  Upload, 
  Trash2, 
  Check, 
  AlertCircle, 
  Image as ImageIcon, 
  Loader2,
  MapPin,
  MessageSquare
} from "lucide-react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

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
    <form onSubmit={handleSubmit} className="bg-white rounded-[2rem] border border-neutral-200/50 p-8 sm:p-10 flex flex-col gap-8 shadow-sm">
      <div className="flex flex-col gap-2">
        <label className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-black">Studio / Space Name *</label>
        <input
          name="studioName"
          defaultValue={portfolio?.studioName ?? ""}
          required
          placeholder="e.g. My Design Studio"
          className="w-full bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm text-neutral-800 outline-none focus:border-[#A79277] focus:ring-2 focus:ring-amber-100/20 transition-all font-medium"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-black">Space Category *</label>
        <div className="relative">
          <select
            name="category"
            defaultValue={portfolio?.category ?? "Interior Design"}
            required
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm text-neutral-850 outline-none focus:border-[#A79277] transition-all font-medium appearance-none cursor-pointer"
          >
            <option value="Interior Design">Interior Design</option>
            <option value="PG">PG / Co-Living</option>
            <option value="Flat">Flat / Apartment</option>
            <option value="General">General (Cafes, Restaurants, etc.)</option>
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>
      </div>

      {category === "PG" && (
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-black">PG Type *</label>
          <div className="relative">
            <select
              name="subCategory"
              defaultValue={portfolio?.subCategory ?? "Co-living"}
              required
              className="w-full bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm text-neutral-850 outline-none focus:border-[#A79277] transition-all font-medium appearance-none cursor-pointer"
            >
              <option value="Co-living">Co-living</option>
              <option value="Gents">Gents</option>
              <option value="Ladies">Ladies</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-black">About My Style (Design Philosophy / Bio)</label>
        <textarea
          name="bio"
          defaultValue={portfolio?.bio ?? ""}
          rows={4}
          placeholder="Tell people about your vision, amenities, guidelines, or style..."
          className="w-full bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm text-neutral-800 outline-none focus:border-[#A79277] focus:ring-2 focus:ring-amber-100/20 transition-all resize-none font-medium"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { name: "instagram", placeholder: "link to instagram", label: "Instagram", icon: InstagramIcon },
          { name: "linkedin", placeholder: "link to linkedin", label: "LinkedIn", icon: LinkedinIcon },
          { name: "whatsapp", placeholder: "whatsapp number", label: "WhatsApp", icon: MessageSquare },
          { name: "locationAddress", placeholder: "e.g. 123 Design St, Mumbai", label: "Studio / PG Address", icon: MapPin },
        ].map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.name} className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-black flex items-center gap-1.5">
                <Icon className="w-3.5 h-3.5 text-neutral-400" />
                {f.label}
              </label>
              <input
                name={f.name}
                defaultValue={(portfolio as unknown as Record<string, string | null | undefined>)?.[f.name] ?? ""}
                placeholder={f.placeholder}
                className="w-full bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm text-neutral-850 outline-none focus:border-[#A79277] focus:ring-2 focus:ring-amber-100/20 transition-all font-medium"
              />
            </div>
          );
        })}
      </div>

      {/* ── Hero Image (Optional) ── */}
      <div className="flex flex-col gap-4 pt-6 border-t border-neutral-100">
        <div className="flex items-center justify-between">
          <div>
            <label className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-black block">Hero / Banner Image <span className="normal-case font-medium text-neutral-300">(optional)</span></label>
            <p className="text-[10px] text-neutral-400 mt-1">Used as the main header background on your public page.</p>
          </div>
          {featuredImage && (
            <button 
              type="button" 
              onClick={() => setFeaturedImage("")} 
              className="inline-flex items-center gap-1 text-[10px] text-rose-500 hover:text-rose-700 font-black uppercase tracking-widest transition-colors"
            >
              <Trash2 className="w-3 h-3" /> Remove
            </button>
          )}
        </div>

        {featuredImage ? (
          <div className="relative group rounded-xl overflow-hidden shadow-sm h-48 border border-neutral-200/50">
            <img src={featuredImage} alt="Hero preview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/35 transition-all" />
            <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm text-[9px] uppercase tracking-widest font-black text-emerald-700 px-3 py-1.5 rounded-lg border border-emerald-100/30 flex items-center gap-1">
              <Check className="w-3 h-3" /> Hero Image Configured
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => heroInputRef.current?.click()}
            disabled={uploadingHero}
            className="w-full h-32 border-2 border-dashed border-neutral-200 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-[#A79277] hover:bg-neutral-50/50 transition-all group disabled:opacity-60"
          >
            {uploadingHero ? (
              <>
                <Loader2 className="w-5 h-5 text-[#A79277] animate-spin" />
                <div className="w-32 h-1 bg-neutral-100 rounded-full overflow-hidden mt-1">
                  <div className="h-full bg-[#A79277] rounded-full transition-all duration-300" style={{ width: `${heroProgress}%` }} />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-[#A79277] font-black">Uploading {heroProgress}%</span>
              </>
            ) : (
              <>
                <Upload className="w-6 h-6 text-neutral-300 group-hover:text-[#A79277] transition-colors" />
                <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-black group-hover:text-neutral-700">Click to Upload Hero Image</span>
                <span className="text-[9px] text-neutral-400 font-medium">JPG, PNG, WEBP — max 10MB</span>
              </>
            )}
          </button>
        )}
        <input ref={heroInputRef} type="file" accept="image/*" className="hidden" onChange={handleHeroUpload} />
      </div>

      {error && (
        <div className="flex items-center gap-2 text-rose-500 bg-rose-50 border border-rose-100 rounded-xl p-3 text-[10px] font-black uppercase tracking-widest">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={saving}
        className="self-start bg-neutral-950 text-white text-[10px] uppercase tracking-widest px-10 py-4 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all disabled:opacity-50 font-black shadow-md"
      >
        {saving ? "Saving..." : saved ? "Saved Successfully ✓" : "Save Changes"}
      </button>
    </form>
  );
}
