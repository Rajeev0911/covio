"use client";

import { useState } from "react";
import { upsertPortfolio } from "@/actions/portfolio";
import type { Portfolio } from "@/types";

export function ProfileForm({ portfolio }: { portfolio: Portfolio | null }) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const form = e.currentTarget;
    const data = {
      studioName: (form.elements.namedItem("studioName") as HTMLInputElement).value,
      bio: (form.elements.namedItem("bio") as HTMLTextAreaElement).value,
      instagram: (form.elements.namedItem("instagram") as HTMLInputElement).value,
      linkedin: (form.elements.namedItem("linkedin") as HTMLInputElement).value,
      whatsapp: (form.elements.namedItem("whatsapp") as HTMLInputElement).value,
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
    <form onSubmit={handleSubmit} className="bg-white border border-stone-200 shadow-soft p-12 flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <label className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-medium">Studio Name *</label>
        <input
          name="studioName"
          defaultValue={portfolio?.studioName ?? ""}
          required
          placeholder="e.g. Atelier Noir"
          className="w-full border-b border-stone-200 py-3 text-sm outline-none focus:border-stone-900 transition-luxury font-light bg-transparent"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-medium">Design Philosophy</label>
        <textarea
          name="bio"
          defaultValue={portfolio?.bio ?? ""}
          rows={5}
          placeholder="Describe your creative vision and aesthetic signature..."
          className="w-full border-b border-stone-200 py-3 text-sm outline-none focus:border-stone-900 transition-luxury resize-none font-light bg-transparent"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
        {[
          { name: "instagram", placeholder: "instagram.com/studio", label: "Instagram" },
          { name: "linkedin", placeholder: "linkedin.com/in/designer", label: "LinkedIn" },
          { name: "whatsapp", placeholder: "+91 00000 00000", label: "WhatsApp" },
        ].map((f) => (
          <div key={f.name} className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-medium">{f.label}</label>
            <input
              name={f.name}
              defaultValue={(portfolio as unknown as Record<string, string | null | undefined>)?.[f.name] ?? ""}
              placeholder={f.placeholder}
              className="w-full border-b border-stone-200 py-3 text-sm outline-none focus:border-stone-900 transition-luxury font-light bg-transparent"
            />
          </div>
        ))}
      </div>

      {error && <p className="text-[10px] uppercase tracking-widest text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="self-start bg-[#1a1817] text-white text-[10px] uppercase tracking-[0.3em] px-12 py-4 hover:bg-stone-800 transition-luxury disabled:opacity-50 shadow-xl shadow-stone-100"
      >
        {saving ? "Saving..." : saved ? "Saved ✓" : "Save Profile"}
      </button>
    </form>
  );
}