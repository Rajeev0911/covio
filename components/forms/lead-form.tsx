"use client";

import { useState } from "react";

export function LeadForm({ portfolioId }: { portfolioId: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = e.currentTarget;
    const data = {
      portfolioId,
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      budget: (form.elements.namedItem("budget") as HTMLInputElement).value,
      timeline: (form.elements.namedItem("timeline") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to send");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="bg-white border border-stone-100 shadow-soft p-16 text-center animate-fade-in">
        <p className="font-display text-4xl text-[#1a1817] mb-6 italic font-light">Message Received</p>
        <p className="text-[11px] uppercase tracking-[0.3em] text-stone-400 font-light">We will review your inquiry with the utmost care.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-stone-200 shadow-soft p-12 flex flex-col gap-10">
      <div className="grid grid-cols-2 gap-x-12 gap-y-10">
        {[
          { name: "name", label: "Identity *", placeholder: "Your full name", required: true },
          { name: "email", label: "Correspondence *", placeholder: "email@example.com", type: "email", required: true },
          { name: "budget", label: "Investment", placeholder: "e.g. ₹50L+" },
          { name: "timeline", label: "Anticipated Start", placeholder: "e.g. Autumn 2026" },
        ].map((f) => (
          <div key={f.name} className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-medium">{f.label}</label>
            <input
              name={f.name}
              type={f.type ?? "text"}
              required={f.required}
              placeholder={f.placeholder}
              className="w-full border-b border-stone-200 py-3 text-sm outline-none focus:border-stone-900 transition-luxury font-light bg-transparent"
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-medium">Narrative</label>
        <textarea
          name="message"
          rows={5}
          placeholder="Share your vision for the space..."
          className="w-full border-b border-stone-200 py-3 text-sm outline-none focus:border-stone-900 transition-luxury resize-none font-light bg-transparent"
        />
      </div>

      {error && <p className="text-[10px] uppercase tracking-widest text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#1a1817] text-white py-5 text-[10px] uppercase tracking-[0.3em] font-medium hover:bg-stone-800 transition-luxury disabled:opacity-50 shadow-xl shadow-stone-100"
      >
        {loading ? "Sending..." : "Submit Inquiry"}
      </button>
    </form>
  );
}