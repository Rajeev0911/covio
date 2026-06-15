"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface ShareButtonProps {
  slug: string;
  studioName: string;
}

export function ShareButton({ slug, studioName }: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Construct URL on the client side with /space/ route
  const shareUrl = typeof window !== "undefined"
    ? `${window.location.origin}/space/${slug}`
    : `https://studyo.space/space/${slug}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text", err);
    }
  };

  const shareOptions = [
    {
      name: "WhatsApp",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path fillRule="evenodd" clipRule="evenodd" d="M12.031 2C6.478 2 2 6.478 2 12.031c0 1.895.523 3.66 1.431 5.17L2 22l4.953-1.301c1.47.8 3.141 1.262 4.918 1.262 5.553 0 10.031-4.478 10.031-10.031C21.902 6.478 17.584 2 12.031 2zm6.233 13.916c-.256-.128-1.517-.749-1.752-.834-.235-.086-.407-.128-.577.128-.171.257-.662.834-.812 1.006-.15.17-.3.192-.556.064a7.002 7.002 0 01-2.062-1.27c-.777-.693-1.302-1.55-1.455-1.806-.153-.256-.016-.395.112-.522.115-.115.256-.3.385-.449.128-.149.17-.256.256-.427.085-.17.042-.32-.021-.448-.064-.128-.577-1.39-.79-1.902-.207-.5-.422-.43-.578-.438-.149-.008-.32-.008-.491-.008a.945.945 0 00-.684.32c-.235.256-.897.876-.897 2.136s.918 2.478 1.046 2.649c.128.17 1.807 2.76 4.379 3.868.612.264 1.09.422 1.463.54.615.195 1.175.167 1.617.1a2.383 2.383 0 001.562-1.1c.17-.34.17-.633.12-.684-.04-.05-.16-.085-.41-.213z" fill="currentColor"/>
        </svg>
      ),
      color: "bg-emerald-500 hover:bg-emerald-600 text-white",
      href: `https://api.whatsapp.com/send?text=${encodeURIComponent(
        `Check out ${studioName} on Studyo.space: ${shareUrl}`
      )}`,
      target: "_blank",
    },
    {
      name: "Email",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      color: "bg-slate-700 hover:bg-slate-800 text-white",
      href: `mailto:?subject=${encodeURIComponent(
        `${studioName} Space Portfolio`
      )}&body=${encodeURIComponent(
        `Hi,\n\nHave a look at ${studioName} on Studyo.space here:\n${shareUrl}\n\nBest regards.`
      )}`,
      target: "_self",
    },
    {
      name: "Twitter / X",
      icon: (
        <svg className="w-5.5 h-5.5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
      color: "bg-slate-900 hover:bg-black text-white",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        `Check out ${studioName} on Studyo.space: ${shareUrl}`
      )}`,
      target: "_blank",
    },
    {
      name: "LinkedIn",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
      color: "bg-blue-600 hover:bg-blue-700 text-white",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      target: "_blank",
    }
  ];

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setIsOpen(true)}
        className="text-[11px] text-center sm:text-left uppercase tracking-[0.3em] text-slate-600 border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 hover:text-slate-800 active:scale-95 transition-all font-bold px-8 py-3.5"
      >
        Share Site
      </Button>

      {/* Share Modal Dialog */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-300"
          />

          {/* Modal Container */}
          <div className="bg-white relative w-full max-w-md rounded-[2rem] border border-slate-100 overflow-hidden shadow-2xl p-7 z-10 animate-in zoom-in-95 duration-300 space-y-6">
            <div className="flex justify-between items-center pb-2">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-slate-800">Share Your Site</h3>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-1">Let the world see your space</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-800 transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            {/* Quick URL Copy Bar */}
            <div className="flex items-center bg-slate-50 p-2 rounded-2xl border border-slate-100 gap-2">
              <span className="text-xs text-slate-500 font-bold truncate flex-1 pl-3 select-all">
                {shareUrl}
              </span>
              <Button
                onClick={handleCopy}
                className={`text-[9px] uppercase tracking-widest font-black px-4 py-2.5 shadow-sm ${
                  copied
                    ? "bg-emerald-500 text-white"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                {copied ? "Link Copied" : "Copy Link"}
              </Button>
            </div>

            {/* Share Link Platforms Grid */}
            <div className="grid grid-cols-2 gap-4">
              {shareOptions.map((opt) => (
                <a
                  key={opt.name}
                  href={opt.href}
                  target={opt.target}
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-2xl text-[10px] uppercase tracking-widest font-bold shadow-sm transition-all active:scale-95 ${opt.color}`}
                >
                  {opt.icon}
                  <span>{opt.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
