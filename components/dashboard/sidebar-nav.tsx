"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SidebarNav() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/dashboard", label: "Overview" },
    { href: "/dashboard/profile", label: "Profile" },
    { href: "/dashboard/projects", label: "Gallery" },
    { href: "/dashboard/settings", label: "Account" },
  ];

  return (
    <nav className="flex flex-col flex-1 px-6">
      {navLinks.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`text-[11px] uppercase tracking-[0.25em] py-4 px-6 transition-all duration-300 ${
              isActive 
                ? "text-black font-bold bg-stone-50 border-l-4 border-black" 
                : "text-stone-400 hover:text-black hover:bg-stone-50 border-l-4 border-transparent"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
