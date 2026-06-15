"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GoogleSignIn } from "@/components/auth/google-sign-in";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      
      router.push("/dashboard");
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Invalid email or password");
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
            Welcome Back
          </h2>
          <p className="text-[11px] uppercase tracking-[0.2em] text-stone-400 mb-10 font-light">
            Authentication for discerning designers
          </p>

          <GoogleSignIn />

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-stone-100"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-widest">
              <span className="bg-white px-4 text-stone-400">Or use email</span>
            </div>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-medium">Email</label>
              <input
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-b border-stone-200 py-2.5 text-sm outline-none focus:border-stone-900 transition-luxury bg-transparent font-light"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-medium">Password</label>
                <Link href="/forgot-password" className="text-[9px] uppercase tracking-[0.1em] text-stone-400 hover:text-stone-900 transition-colors">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border-b border-stone-200 py-2.5 text-sm outline-none focus:border-stone-900 transition-luxury bg-transparent font-light pr-10"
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
            
            {error && <p className="text-[10px] uppercase tracking-widest text-red-500 mb-2">{error}</p>}
            
            <Button
              type="submit"
              isLoading={loading}
              className="w-full bg-[#1a1817] text-white py-4 text-[10px] uppercase tracking-[0.3em] font-medium hover:bg-stone-800 transition-luxury mt-4 shadow-lg shadow-stone-100"
            >
              Sign In
            </Button>

            <div className="text-center mt-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-stone-400">
                Don&apos;t have an account?{" "}
                <Link href="/signup" className="text-stone-900 font-medium hover:underline">
                  Sign Up
                </Link>
              </p>
            </div>
          </form>
        </div>
        <p className="text-[10px] text-center text-stone-400 uppercase tracking-[0.3em] mt-12 font-light">MintSpace Access</p>
      </div>
    </div>
  );
}
