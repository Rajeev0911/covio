"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignOutButton } from "@/components/ui/sign-out-button";

interface DashboardLayoutClientProps {
  email: string;
  children: React.ReactNode;
}

export function DashboardLayoutClient({ email, children }: DashboardLayoutClientProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close sidebar drawer when changing routes (for mobile/tablet)
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/dashboard", label: "Home" },
    { href: "/dashboard/profile", label: "My Profile" },
    { href: "/dashboard/projects", label: "My Projects" },
    { href: "/dashboard/sections", label: "Site Sections" },
    { href: "/dashboard/property", label: "Property" },
    { href: "/dashboard/settings", label: "Settings" },
  ];

  // Prevent background scroll when sidebar drawer is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  const SidebarContent = () => (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Brand Logo */}
      <div className="py-8 lg:py-10 px-8 lg:px-10">
        <Link href="/" className="font-display text-4xl font-bold tracking-tighter block italic text-slate-800">
          Studyo<span className="text-[#A79277]">.</span>space
        </Link>
        <p className="text-[9px] uppercase tracking-[0.4em] text-slate-400 mt-1.5 font-bold">Dashboard</p>
        {/* Home / Marketplace link */}
        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 text-[9px] uppercase tracking-widest font-bold text-slate-400 hover:text-slate-800 transition-colors group"
        >
          <svg
            className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Marketplace
        </Link>
      </div>

      {/* Nav Link List */}
      <nav className="flex flex-col gap-2 px-6">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[10px] uppercase tracking-[0.25em] py-3.5 px-6 rounded-2xl transition-all duration-300 font-bold ${
                isActive
                  ? "text-white bg-slate-800 shadow-md shadow-slate-900/10"
                  : "text-slate-400 hover:text-slate-950 hover:bg-slate-50"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Profile & Signout at Bottom */}
      <div className="mt-auto p-8 lg:p-10 border-t border-slate-100/50">
        <div className="mb-6">
          <p className="text-[9px] uppercase tracking-[0.2em] text-slate-500 mb-1 font-bold">Signed in as</p>
          <p className="text-[11px] text-slate-900 font-bold truncate max-w-[200px]">{email}</p>
        </div>
        <SignOutButton />
      </div>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-[#f8fafc] overflow-hidden lg:p-6 lg:gap-6">
      {/* ── Mobile/Tablet Header Top Bar ── */}
      <header className="lg:hidden flex items-center justify-between bg-white border-b border-slate-100 px-6 py-4 z-30 shrink-0">
        <Link href="/" className="font-display text-2xl font-bold tracking-tighter italic text-slate-800">
          Studyo<span className="text-[#A79277]">.</span>space
        </Link>
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 text-slate-500 hover:text-slate-800 transition-colors focus:outline-none"
          aria-label="Open navigation sidebar"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </header>

      {/* ── Mobile Sidebar Drawer Slide-out overlay ── */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-350"
          />
          {/* Drawer Panel */}
          <aside className="relative flex flex-col w-72 max-w-[85vw] h-full bg-white shadow-2xl z-10 animate-in slide-in-from-left duration-300 border-r border-slate-100">
            {/* Close button inside Drawer */}
            <div className="absolute top-4 right-4 z-20">
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-800 transition-colors"
                aria-label="Close sidebar"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* ── Desktop Sidebar Static aside ── */}
      <aside className="hidden lg:flex w-72 shrink-0 glass-card flex-col h-full overflow-hidden border-r border-slate-100/50">
        <SidebarContent />
      </aside>

      {/* ── Main Content Area ── */}
      <main className="flex-1 overflow-y-auto bg-white lg:glass-card h-full p-6 sm:p-10 lg:p-16">
        <div className="max-w-5xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
