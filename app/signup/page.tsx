"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GoogleSignIn } from "@/components/auth/google-sign-in";
import { Eye, EyeOff } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState("");
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMessage("");
    try {
      const res = await fetch("/api/auth/otp/send", {
        method: "POST",
        body: JSON.stringify({ email: formData.email }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send OTP");
      
      setSuccessMessage("Verification code sent to your email!");
      setShowOtpInput(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyAndSignup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        body: JSON.stringify({ ...formData, otp }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Invalid OTP");
      
      router.push("/dashboard");
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Invalid OTP or registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <Link href="/" className="font-display text-4xl font-bold tracking-tighter block text-center mb-16 text-[#1a1817] italic">
          MintSpace
        </Link>

        <div className="bg-white rounded-none border border-stone-100 shadow-soft p-10">
          <h2 className="font-display text-3xl font-light text-[#1a1817] mb-2 tracking-wide">
            {showOtpInput ? "Verify Email" : "Create Account"}
          </h2>
          <p className="text-[11px] uppercase tracking-[0.2em] text-stone-400 mb-10 font-light">
            {showOtpInput 
              ? `Enter the code sent to ${formData.email}` 
              : "Join our community of designers"}
          </p>

          {!showOtpInput && (
            <>
              <GoogleSignIn />

              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-stone-100"></div>
                </div>
                <div className="relative flex justify-center text-[10px] uppercase tracking-widest">
                  <span className="bg-white px-4 text-stone-400">Or use email</span>
                </div>
              </div>
            </>
          )}

          <form onSubmit={showOtpInput ? handleVerifyAndSignup : handleSendOtp} className="flex flex-col gap-6">
            {!showOtpInput ? (
              <>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-medium">Full Name</label>
                  <input
                    name="name"
                    placeholder="Julianne Moore"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border-b border-stone-200 py-2.5 text-sm outline-none focus:border-stone-900 transition-luxury bg-transparent font-light"
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-medium">Phone Number</label>
                  <input
                    name="phoneNumber"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className="w-full border-b border-stone-200 py-2.5 text-sm outline-none focus:border-stone-900 transition-luxury bg-transparent font-light"
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-medium">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border-b border-stone-200 py-2.5 text-sm outline-none focus:border-stone-900 transition-luxury bg-transparent font-light"
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-medium">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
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
              </>
            ) : (
              <div className="flex flex-col gap-4 items-center">
                <label className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-medium">Security Code</label>
                <input
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full text-center tracking-[1em] text-2xl font-light border-b border-stone-200 py-4 outline-none focus:border-stone-900 transition-luxury bg-transparent"
                  required
                  maxLength={6}
                />
              </div>
            )}
            
            {error && <p className="text-[10px] uppercase tracking-widest text-red-500 mb-2">{error}</p>}
            {successMessage && <p className="text-[10px] uppercase tracking-widest text-stone-600 mb-2 font-medium">✓ {successMessage}</p>}
            
            <Button
              type="submit"
              isLoading={loading}
              className="w-full bg-[#1a1817] text-white py-4 text-[10px] uppercase tracking-[0.3em] font-medium hover:bg-stone-800 transition-luxury mt-4 shadow-lg shadow-stone-100"
            >
              {showOtpInput ? "Verify & Register" : "Send Verification Code"}
            </Button>

            {!showOtpInput ? (
              <div className="text-center mt-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone-400">
                  Already have an account?{" "}
                  <Link href="/login" className="text-stone-900 font-medium hover:underline">
                    Sign In
                  </Link>
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowOtpInput(false)}
                className="text-[10px] uppercase tracking-[0.2em] text-stone-400 hover:text-stone-900 transition-luxury text-center mt-2"
              >
                ← Back to details
              </button>
            )}
          </form>
        </div>
        <p className="text-[10px] text-center text-stone-400 uppercase tracking-[0.3em] mt-12 font-light">MintSpace Access</p>
      </div>
    </div>
  );
}
