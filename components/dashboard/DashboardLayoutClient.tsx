"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignOutButton } from "@/components/ui/sign-out-button";
import { 
  LayoutDashboard, 
  User, 
  Folder, 
  Layers, 
  Home, 
  Settings, 
  Menu, 
  X, 
  ChevronLeft,
  ShieldAlert
} from "lucide-react";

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
    { href: "/dashboard", label: "Home", icon: LayoutDashboard },
    { href: "/dashboard/profile", label: "My Profile", icon: User },
    { href: "/dashboard/projects", label: "My Projects", icon: Folder },
    { href: "/dashboard/sections", label: "Site Sections", icon: Layers },
    { href: "/dashboard/property", label: "Property", icon: Home },
    { href: "/dashboard/settings", label: "Settings", icon: Settings },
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
    <div className="flex flex-col h-full overflow-y-auto bg-neutral-950 text-neutral-100">
      {/* Brand Logo */}
      <div className="py-8 lg:py-10 px-8">
        <Link href="/" className="font-display text-3xl font-extrabold tracking-tighter block italic text-white hover:opacity-90 transition-opacity">
          Studyo<span className="text-[#A79277]">.</span>space
        </Link>
        <p className="text-[9px] uppercase tracking-[0.4em] text-neutral-500 mt-2 font-black">Creator Hub</p>
        
        {/* Marketplace / Home Link */}
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-black text-neutral-400 hover:text-[#A79277] transition-all group"
        >
          <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          Marketplace
        </Link>
      </div>

      {/* Nav Link List */}
      <nav className="flex flex-col gap-1.5 px-4 my-2">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3.5 text-[10px] uppercase tracking-[0.2em] py-3.5 px-5 rounded-xl transition-all duration-300 font-bold ${
                isActive
                  ? "text-neutral-900 bg-[#A79277] shadow-lg shadow-[#A79277]/25"
                  : "text-neutral-400 hover:text-white hover:bg-neutral-900/60"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-neutral-950" : "text-neutral-500 group-hover:text-white"}`} />
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Profile & Signout at Bottom */}
      <div className="mt-auto p-8 border-t border-neutral-900/80 bg-neutral-950">
        <div className="mb-6">
          <p className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 mb-1 font-bold">Signed in as</p>
          <p className="text-[11px] text-neutral-200 font-bold truncate max-w-[200px]">{email}</p>
        </div>
        <SignOutButton />
      </div>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-[#FDFBF7] overflow-hidden lg:p-4 lg:gap-4">
      {/* ── Mobile/Tablet Header Top Bar ── */}
      <header className="lg:hidden flex items-center justify-between bg-neutral-950 border-b border-neutral-900 px-6 py-4.5 z-30 shrink-0">
        <Link href="/" className="font-display text-2xl font-bold tracking-tighter italic text-white">
          Studyo<span className="text-[#A79277]">.</span>space
        </Link>
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 text-neutral-400 hover:text-white transition-colors focus:outline-none"
          aria-label="Open navigation sidebar"
        >
          <Menu className="w-6 h-6" />
        </button>
      </header>

      {/* ── Mobile Sidebar Drawer Slide-out overlay ── */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-neutral-950/80 backdrop-blur-sm animate-in fade-in duration-350"
          />
          {/* Drawer Panel */}
          <aside className="relative flex flex-col w-72 max-w-[85vw] h-full bg-neutral-950 shadow-2xl z-10 animate-in slide-in-from-left duration-300 border-r border-neutral-900">
            {/* Close button inside Drawer */}
            <div className="absolute top-4 right-4 z-20">
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 text-neutral-400 hover:text-white transition-colors"
                aria-label="Close sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* ── Desktop Sidebar Static aside ── */}
      <aside className="hidden lg:flex w-68 shrink-0 flex-col h-full overflow-hidden rounded-[1.75rem] border border-neutral-900/10 shadow-sm bg-neutral-950">
        <SidebarContent />
      </aside>

      {/* ── Main Content Area ── */}
      <main className="flex-1 overflow-y-auto bg-white border border-neutral-200/50 rounded-none lg:rounded-[1.75rem] shadow-sm h-full p-6 sm:p-10 lg:p-12">
        <div className="max-w-5xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}

