import { getSession } from "@/lib/auth-jwt";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SignOutButton } from "@/components/ui/sign-out-button";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/login");

  const navLinks = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/dashboard/profile", label: "Profile" },
    { href: "/dashboard/projects", label: "Projects" },
    { href: "/dashboard/settings", label: "Settings" },
  ];

  return (
    <div className="flex min-h-screen bg-[#faf9f7]">
      <aside className="w-56 shrink-0 border-r border-stone-100 bg-white flex flex-col py-8 px-4">
        <Link href="/" className="font-display text-xl font-semibold px-3 mb-10 block">
          Covio
        </Link>
        <nav className="flex flex-col gap-1 flex-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-stone-600 hover:text-stone-900 hover:bg-stone-50 px-3 py-2 rounded-lg transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-stone-100 pt-4 mt-4">
          <p className="text-xs text-stone-400 px-3 mb-2 truncate">{(session as any).email}</p>
          <SignOutButton />
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-auto">{children}</main>
    </div>
  );
}