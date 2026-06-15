"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";

declare global {
  interface Window {
    google?: any;
  }
}

export function GoogleSignIn() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const divRef = useRef<HTMLDivElement>(null);

  const handleCallback = async (response: any) => {
    setIsLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        body: JSON.stringify({ credential: response.credential }),
        headers: { "Content-Type": "application/json" },
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Google login failed");

      router.push("/dashboard");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const initializeGoogle = () => {
      if (window.google && divRef.current) {
        window.google.accounts.id.initialize({
          client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
          callback: handleCallback,
        });
        window.google.accounts.id.renderButton(divRef.current, {
          theme: "outline",
          size: "large",
          width: divRef.current.offsetWidth,
          text: "continue_with",
          shape: "rectangular",
        });
      }
    };

    if (window.google) {
      initializeGoogle();
    }
  }, []);

  return (
    <div className="w-full">
      <Script 
        src="https://accounts.google.com/gsi/client" 
        strategy="afterInteractive" 
        onLoad={() => {
          if (window.google && divRef.current) {
            window.google.accounts.id.initialize({
              client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
              callback: handleCallback,
            });
            window.google.accounts.id.renderButton(divRef.current, {
              theme: "outline",
              size: "large",
              width: "100%",
              text: "continue_with",
              shape: "rectangular",
            });
          }
        }}
      />
      <div ref={divRef} className="w-full min-h-[44px] flex justify-center" />
      {error && <p className="text-[10px] text-red-500 mt-2 uppercase tracking-widest text-center">{error}</p>}
      {isLoading && <p className="text-[10px] text-stone-400 mt-2 uppercase tracking-widest text-center animate-pulse">Verifying Google Account...</p>}
    </div>
  );
}
