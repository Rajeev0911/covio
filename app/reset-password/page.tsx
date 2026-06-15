"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get("email") || "";

  const [email, setEmail] = useState(emailParam);
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/forgot-password/reset", {
        method: "POST",
        body: JSON.stringify({ email, otp, password }),
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Reset failed");

      setSuccess(true);
      setTimeout(() => {
        router.push("/login");
      }, 3000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-sm">
      <Link href="/" className="font-display text-4xl font-bold tracking-tighter block text-center mb-16 text-[#1a1817] italic">
        MintSpace
      </Link>

      <div className="bg-white rounded-none border border-stone-100 shadow-soft p-10">
        <h2 className="font-display text-3xl font-light text-[#1a1817] mb-2 tracking-wide">
          New Password
        </h2>
        <p className="text-[11px] uppercase tracking-[0.2em] text-stone-400 mb-10 font-light">
          Verify code and choose a new password
        </p>

        {success ? (
          <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-xl text-center">
            <p className="text-emerald-700 text-sm font-medium">
              Password successfully reset! Redirecting to login...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-medium">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-b border-stone-200 py-2 text-sm outline-none focus:border-stone-900 transition-luxury bg-transparent font-light"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-medium text-center">Verification Code</label>
              <input
                type="text"
                placeholder="000000"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full text-center tracking-[0.5em] text-xl font-light border-b border-stone-200 py-3 outline-none focus:border-stone-900 transition-luxury bg-transparent"
                required
                maxLength={6}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-medium">New Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border-b border-stone-200 py-2 text-sm outline-none focus:border-stone-900 transition-luxury bg-transparent font-light pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && <p className="text-[10px] uppercase tracking-widest text-red-500">{error}</p>}

            <Button
              type="submit"
              isLoading={loading}
              className="w-full bg-[#1a1817] text-white py-4 text-[10px] uppercase tracking-[0.3em] font-medium hover:bg-stone-800 transition-luxury shadow-lg shadow-stone-100 mt-4"
            >
              Reset Password
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center px-4">
      <Suspense fallback={<div>Loading...</div>}>
        <ResetPasswordForm />
      </Suspense>
    </div>
  );
}
