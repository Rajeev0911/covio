"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isNewUser, setIsNewUser] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMessage("");
    try {
      const res = await fetch("/api/auth/otp/send", {
        method: "POST",
        body: JSON.stringify({ email, isRegistering: isNewUser }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send OTP");
      
      setSuccessMessage("Code sent successfully! Please check your inbox.");
      setShowOtpInput(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        body: JSON.stringify({ email, otp, name: isNewUser ? name : undefined }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Invalid OTP");
      
      router.push("/dashboard");
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Invalid OTP");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#faf9f7] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <Link href="/" className="font-display text-2xl font-semibold block text-center mb-12">
          Covio
        </Link>

        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8">
          <h2 className="font-display text-2xl font-medium text-stone-900 mb-1">
            {showOtpInput ? "Enter Code" : "Welcome back"}
          </h2>
          <p className="text-sm text-stone-400 mb-6">
            {showOtpInput 
              ? `We've sent a code to ${email}` 
              : "Sign in or create an account with your email"}
          </p>

          <form onSubmit={showOtpInput ? handleVerifyOtp : handleSendOtp} className="flex flex-col gap-3">
            {!showOtpInput ? (
              <>
                <div className="flex items-center gap-2 mb-2">
                  <input 
                    type="checkbox" 
                    id="isNewUser" 
                    checked={isNewUser} 
                    onChange={(e) => setIsNewUser(e.target.checked)}
                    className="rounded border-stone-200"
                  />
                  <label htmlFor="isNewUser" className="text-xs text-stone-500">I'm new here (Register)</label>
                </div>
                {isNewUser && (
                  <input
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm outline-none focus:border-stone-400 focus:ring-2 focus:ring-stone-100 transition-all"
                    required
                  />
                )}
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm outline-none focus:border-stone-400 focus:ring-2 focus:ring-stone-100 transition-all"
                  required
                />
              </>
            ) : (
              <input
                placeholder="6-digit code"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm outline-none focus:border-stone-400 focus:ring-2 focus:ring-stone-100 transition-all text-center tracking-widest text-lg font-medium"
                required
                maxLength={6}
              />
            )}
            
            {error && <p className="text-xs text-red-500 mb-2">{error}</p>}
            {successMessage && <p className="text-xs text-green-600 mb-2 font-medium">✓ {successMessage}</p>}
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-stone-900 text-white rounded-xl py-2.5 text-sm font-medium hover:bg-stone-700 transition-all disabled:opacity-50 mt-1"
            >
              {loading ? "..." : showOtpInput ? "Verify & Continue" : "Send Code"}
            </button>

            {showOtpInput && (
              <button
                type="button"
                onClick={() => setShowOtpInput(false)}
                className="text-xs text-stone-400 hover:text-stone-600 transition-colors"
              >
                ← Back to email
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}