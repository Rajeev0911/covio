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
  ShieldAlert,
  ExternalLink
} from "lucide-react";

interface DashboardLayoutClientProps {
  email: string;
  slug: string | null;
  children: React.ReactNode;
}

export function DashboardLayoutClient({ email, slug, children }: DashboardLayoutClientProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close sidebar drawer when changing routes (for mobile/tablet)
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  const primaryLinks = [
    { href: "/dashboard", label: "Home", icon: LayoutDashboard },
    { href: "/dashboard/profile", label: "My Profile", icon: User },
    { href: "/dashboard/sections", label: "Site Sections", icon: Layers },
  ];

  const managementLinks = [
    { href: "/dashboard/spaces", label: "Space", icon: Folder },
    { href: "/dashboard/settings", label: "Settings", icon: Settings },
  ];

  const pluginLinks = [
    { href: "/dashboard/property", label: "Operations", icon: Home },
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
    <div className="flex flex-col h-full overflow-y-auto bg-white text-slate-900">
      {/* Brand Logo */}
      <div className="py-10 px-8">
        <Link href="/" className="text-2xl font-black tracking-tight block text-slate-900 hover:opacity-80 transition-opacity">
          Studyo<span className="text-indigo-600">.</span>space
        </Link>
        <p className="text-[10px] uppercase tracking-widest text-slate-400 mt-2 font-bold">Creator Hub</p>
        
        {/* Marketplace / Home Link */}
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-indigo-600 transition-all group"
        >
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Marketplace
        </Link>
      </div>

      {/* Nav Link List */}
      <nav className="flex flex-col gap-1.5 px-4 my-2">
        <p className="px-4 text-[10px] uppercase tracking-widest text-slate-400 mb-2 font-bold">General</p>
        {primaryLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3.5 py-3 px-4 rounded-xl transition-all duration-200 text-sm font-bold ${
                isActive
                  ? "text-indigo-600 bg-indigo-50 shadow-sm border border-indigo-100"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <Icon className={`w-5 h-5 transition-colors ${isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"}`} />
              {link.label}
            </Link>
          );
        })}

        <div className="my-4 border-t border-slate-100 mx-4" />
        <p className="px-4 text-[10px] uppercase tracking-widest text-slate-400 mb-2 font-bold">Management</p>
        {managementLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3.5 py-3 px-4 rounded-xl transition-all duration-200 text-sm font-bold ${
                isActive
                  ? "text-indigo-600 bg-indigo-50 shadow-sm border border-indigo-100"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <Icon className={`w-5 h-5 transition-colors ${isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"}`} />
              {link.label}
            </Link>
          );
        })}

        <div className="my-4 border-t border-slate-100 mx-4" />
        <p className="px-4 text-[10px] uppercase tracking-widest text-slate-400 mb-2 font-bold">Plugins</p>
        {pluginLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3.5 py-3 px-4 rounded-xl transition-all duration-200 text-sm font-bold ${
                isActive
                  ? "text-indigo-600 bg-indigo-50 shadow-sm border border-indigo-100"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <Icon className={`w-5 h-5 transition-colors ${isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"}`} />
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Profile & Signout at Bottom */}
      <div className="mt-auto p-8 border-t border-slate-100">
        <div className="mb-6">
          <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-1.5 font-bold">Signed in as</p>
          <p className="text-sm text-slate-900 font-bold truncate max-w-[200px]">{email}</p>
        </div>
        <SignOutButton />
      </div>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-slate-50 overflow-hidden">
      {/* ── Mobile/Tablet Header Top Bar ── */}
      <header className="lg:hidden flex items-center justify-between bg-white border-b border-slate-200 px-6 py-4 z-30 shrink-0">
        <Link href="/" className="text-xl font-black tracking-tight text-slate-900">
          Studyo<span className="text-indigo-600">.</span>space
        </Link>
        <div className="flex items-center gap-4">
          {slug && (
            <Link 
              href={`/space/${slug}`} 
              target="_blank"
              className="text-indigo-600 hover:text-indigo-700 transition-colors"
              aria-label="View Site"
            >
              <ExternalLink className="w-5 h-5" />
            </Link>
          )}
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-slate-600 hover:text-slate-900 transition-colors focus:outline-none"
            aria-label="Open navigation sidebar"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* ── Mobile Sidebar Drawer Slide-out overlay ── */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300"
          />
          {/* Drawer Panel */}
          <aside className="relative flex flex-col w-72 max-w-[85vw] h-full bg-white shadow-2xl z-10 animate-in slide-in-from-left duration-300 border-r border-slate-200">
            {/* Close button inside Drawer */}
            <div className="absolute top-4 right-4 z-20">
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-900 transition-colors"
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
      <aside className="hidden lg:flex w-72 shrink-0 flex-col h-full overflow-hidden border-r border-slate-200 bg-white">
        <SidebarContent />
      </aside>

      {/* ── Main Content Area ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Desktop Fixed Header */}
        <header className="hidden lg:flex items-center justify-end bg-white border-b border-slate-200 px-12 py-4 z-20 shrink-0 h-16">
          {slug && (
            <Link 
              href={`/space/${slug}`} 
              target="_blank"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-sm hover:shadow-md active:scale-95"
            >
              View Site
              <ExternalLink className="w-4 h-4" />
            </Link>
          )}
        </header>

        <main className="flex-1 overflow-y-auto bg-slate-50 h-full p-6 sm:p-10 lg:p-12">
          <div className="max-w-5xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

