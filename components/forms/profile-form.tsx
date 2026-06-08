"use client";

import { useState } from "react";
import { upsertPortfolio } from "@/actions/portfolio";
import type { Portfolio } from "@/types";

export function ProfileForm({ portfolio }: { portfolio: Portfolio | null }) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [category, setCategory] = useState(portfolio?.category ?? "Interior Design");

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
