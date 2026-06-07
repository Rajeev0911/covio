"use client";

import { useState, useEffect, useRef } from "react";
import { checkSlugAvailability, updateUserSettings } from "@/actions/portfolio";
import { useRouter } from "next/navigation";

interface SettingsFormProps {
  initialName: string;
  initialSlug: string;
}

export function SettingsForm({ initialName, initialSlug }: SettingsFormProps) {
  const [name, setName] = useState(initialName);
  const [slug, setSlug] = useState(initialSlug);
  const [isAvailable, setIsAvailable] = useState(true);
  const [isChecking, setIsChecking] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (slug === initialSlug) {
      setIsAvailable(true);
      setError("");
      return;
    }

    if (!slug) {
      setIsAvailable(false);
      setError("Public URL cannot be empty");
      return;
    }

    setIsChecking(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(async () => {
      try {
        const result = await checkSlugAvailability(slug);
        setIsAvailable(result.available);
        if (!result.available) {
          setError("This Public URL is already taken");
        } else {
          setError("");
        }
      } catch (err) {
        console.error("Failed to check slug", err);
      } finally {
        setIsChecking(false);
      }
    }, 500);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [slug, initialSlug]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isAvailable || isChecking) return;

    setSaving(true);
    setError("");
    try {
      await updateUserSettings({ name, slug });
      setSaved(true);
      router.refresh();
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      setError(err.message || "Failed to update settings");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-[2.5rem] border border-slate-100 p-10 flex flex-col gap-10 shadow-sm">
      <div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-slate-300 font-bold mb-6">Profile Details</p>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold px-4">Display Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full bg-slate-50 p-4 rounded-2xl text-sm text-slate-900 font-bold outline-none focus:ring-2 focus:ring-slate-200 transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold px-4">Public URL</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold">/portfolio/</span>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, "-"))}
                placeholder="your-url"
                className={`w-full bg-slate-50 p-4 pl-[88px] rounded-2xl text-sm font-bold outline-none transition-all ${
                  !isAvailable ? "text-red-500 ring-2 ring-red-100" : "text-slate-900 focus:ring-2 focus:ring-slate-200"
                }`}
              />
              {isChecking && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  <div className="w-4 h-4 border-2 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
                </div>
              )}
            </div>
            {error && <p className="text-[10px] text-red-500 font-bold px-4 mt-1">{error}</p>}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={saving || !isAvailable || isChecking || (name === initialName && slug === initialSlug)}
        className="bg-slate-800 text-white text-[10px] uppercase tracking-[0.2em] px-12 py-4 rounded-xl hover:bg-slate-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-bold self-start"
      >
        {saving ? "Saving..." : saved ? "Changes Saved ✓" : "Save Settings"}
      </button>
    </form>
  );
}
