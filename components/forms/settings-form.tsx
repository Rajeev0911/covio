"use client";

import { useState, useEffect, useRef } from "react";
import { checkSlugAvailability, updateUserSettings } from "@/actions/portfolio";
import { useRouter } from "next/navigation";
import { Loader2, Check, AlertCircle } from "lucide-react";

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
    <form onSubmit={handleSubmit} className="bg-white rounded-[2rem] border border-neutral-200/50 p-8 sm:p-10 flex flex-col gap-8 shadow-sm">
      <div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#A79277] font-black mb-6">Profile Settings</p>
        
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-black">Display Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full bg-neutral-50 border border-neutral-200/50 rounded-xl px-4 py-3.5 text-sm text-neutral-850 font-medium outline-none focus:border-[#A79277] focus:ring-2 focus:ring-amber-100/20 transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-black">Public URL Path</label>
            <div className="relative flex items-center">
              <span className="absolute left-4 text-neutral-400 text-sm font-semibold pointer-events-none">/space/</span>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, "-"))}
                placeholder="your-url"
                className={`w-full bg-neutral-50 border p-3.5 pl-[64px] rounded-xl text-sm font-medium outline-none transition-all ${
                  !isAvailable 
                    ? "text-rose-600 border-rose-350 focus:border-rose-450 focus:ring-rose-100/30" 
                    : "text-neutral-850 border-neutral-200/50 focus:border-[#A79277] focus:ring-amber-100/20"
                }`}
              />
              {isChecking && (
                <div className="absolute right-4">
                  <Loader2 className="w-4 h-4 text-[#A79277] animate-spin" />
                </div>
              )}
              {!isChecking && slug !== initialSlug && isAvailable && (
                <div className="absolute right-4 text-emerald-600 bg-emerald-50 p-1 rounded-full border border-emerald-100/35">
                  <Check className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
            {error && (
              <p className="text-[10px] text-rose-500 font-black uppercase tracking-widest flex items-center gap-1 mt-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {error}
              </p>
            )}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={saving || !isAvailable || isChecking || (name === initialName && slug === initialSlug)}
        className="bg-neutral-950 text-white text-[10px] uppercase tracking-widest px-10 py-4 rounded-xl hover:bg-[#A79277] hover:text-neutral-950 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-black self-start shadow-md"
      >
        {saving ? "Saving..." : saved ? "Changes Saved ✓" : "Save Settings"}
      </button>
    </form>
  );
}
