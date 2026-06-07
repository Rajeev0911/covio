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
      <div className="bg-white rounded-[2.5rem] border border-slate-100 p-16 text-center animate-fade-in shadow-sm">
        <p className="font-display text-4xl text-slate-800 mb-6 font-bold">Message Sent!</p>
        <p className="text-sm text-slate-400 font-medium">Thank you. I will get back to you as soon as possible.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-[2.5rem] border border-slate-100 p-12 flex flex-col gap-10 shadow-sm">
      <div className="grid grid-cols-2 gap-x-12 gap-y-10">
        {[
          { name: "name", label: "Full Name *", placeholder: "Enter your name", required: true },
          { name: "email", label: "Email Address *", placeholder: "email@example.com", type: "email", required: true },
          { name: "budget", label: "Estimated Budget", placeholder: "e.g. ₹50L" },
          { name: "timeline", label: "When to Start?", placeholder: "e.g. In 3 months" },
        ].map((f) => (
          <div key={f.name} className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">{f.label}</label>
            <input
              name={f.name}
              type={f.type ?? "text"}
              required={f.required}
              placeholder={f.placeholder}
              className="w-full border-b border-slate-100 py-3 text-sm text-slate-900 outline-none focus:border-slate-800 transition-all font-medium bg-transparent"
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">Message</label>
        <textarea
          name="message"
          rows={5}
          placeholder="Tell me about your project..."
          className="w-full border-b border-slate-100 py-3 text-sm text-slate-900 outline-none focus:border-slate-800 transition-all resize-none font-medium bg-transparent"
        />
      </div>

      {error && <p className="text-[10px] uppercase tracking-widest text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-slate-800 text-white py-5 rounded-2xl text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-slate-900 transition-all disabled:opacity-50"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}