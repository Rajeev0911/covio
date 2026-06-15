"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch("/api/auth/forgot-password/send", {
        method: "POST",
        body: JSON.stringify({ email }),
        headers: { "Content-Type": "application/json" },
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");

      setSuccess(true);
      // Redirect to reset page after a short delay
      setTimeout(() => {
        router.push(`/reset-password?email=${encodeURIComponent(email)}`);
      }, 3000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <Link href="/" className="font-display text-4xl font-bold tracking-tighter block text-center mb-16 text-[#1a1817] italic">
          MintSpace
        </Link>

        <div className="bg-white rounded-none border border-stone-100 shadow-soft p-10">
          <h2 className="font-display text-3xl font-light text-[#1a1817] mb-2 tracking-wide">
            Reset Password
          </h2>
          <p className="text-[11px] uppercase tracking-[0.2em] text-stone-400 mb-10 font-light">
            Enter your email to receive a reset code
          </p>

          {success ? (
            <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-xl text-center">
              <p className="text-emerald-700 text-sm font-medium">
                Reset code sent! Redirecting you to the verification page...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-medium">Email Address</label>
                <input
                  type="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border-b border-stone-200 py-2.5 text-sm outline-none focus:border-stone-900 transition-luxury bg-transparent font-light"
                  required
                />
              </div>

              {error && <p className="text-[10px] uppercase tracking-widest text-red-500">{error}</p>}

              <Button
                type="submit"
                isLoading={loading}
                className="w-full bg-[#1a1817] text-white py-4 text-[10px] uppercase tracking-[0.3em] font-medium hover:bg-stone-800 transition-luxury shadow-lg shadow-stone-100"
              >
                Send Reset Code
              </Button>

              <div className="text-center">
                <Link href="/login" className="text-[10px] uppercase tracking-[0.2em] text-stone-400 hover:text-stone-900 font-medium">
                  ← Back to Login
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
