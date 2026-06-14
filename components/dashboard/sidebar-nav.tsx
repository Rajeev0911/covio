"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SidebarNav() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/dashboard", label: "Home" },
    { href: "/dashboard/profile", label: "My Profile" },
    { href: "/dashboard/projects", label: "Space" },
    { href: "/dashboard/sections", label: "Site Sections" },
    { href: "/dashboard/property", label: "Operations" },
    { href: "/dashboard/settings", label: "Settings" },
  ];

  return (
    <nav className="flex flex-col gap-2 px-6">
      {navLinks.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`text-[10px] uppercase tracking-[0.25em] py-3.5 px-6 rounded-2xl transition-all duration-300 font-bold ${
              isActive 
                ? "text-white bg-slate-800 shadow-md shadow-slate-100" 
                : "text-slate-400 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
