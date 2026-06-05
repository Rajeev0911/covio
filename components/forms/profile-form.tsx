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
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8 flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-stone-700">Studio Name *</label>
        <input
          name="studioName"
          defaultValue={portfolio?.studioName ?? ""}
          required
          placeholder="Modern Space Studio"
          className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm outline-none focus:border-stone-400 focus:ring-2 focus:ring-stone-100 transition-all"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-stone-700">Bio</label>
        <textarea
          name="bio"
          defaultValue={portfolio?.bio ?? ""}
          rows={4}
          placeholder="A brief description of your studio and design philosophy..."
          className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm outline-none focus:border-stone-400 focus:ring-2 focus:ring-stone-100 transition-all resize-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-4">
        {[
          { name: "instagram", placeholder: "instagram.com/yourstudio", label: "Instagram" },
          { name: "linkedin", placeholder: "linkedin.com/in/yourname", label: "LinkedIn" },
          { name: "whatsapp", placeholder: "+91 98765 43210", label: "WhatsApp" },
        ].map((f) => (
          <div key={f.name} className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-stone-700">{f.label}</label>
            <input
              name={f.name}
              defaultValue={(portfolio as unknown as Record<string, string | null | undefined>)?.[f.name] ?? ""}
              placeholder={f.placeholder}
              className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm outline-none focus:border-stone-400 focus:ring-2 focus:ring-stone-100 transition-all"
            />
          </div>
        ))}
      </div>

      {error && <p className="text-xs text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="self-start bg-stone-900 text-white text-sm px-6 py-2.5 rounded-xl hover:bg-stone-700 transition-all disabled:opacity-50"
      >
        {saving ? "Saving..." : saved ? "Saved ✓" : "Save Profile"}
      </button>
    </form>
  );
}