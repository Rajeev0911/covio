import { getSession } from "@/lib/auth-jwt";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SignOutButton } from "@/components/ui/sign-out-button";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden p-6 gap-6">
      <aside className="w-72 shrink-0 glass-card flex flex-col h-full overflow-hidden">
        <div className="py-12 px-10">
          <Link href="/" className="font-display text-4xl font-bold tracking-tighter block text-gradient italic">
            Studyo
          </Link>
          <p className="text-[9px] uppercase tracking-[0.4em] text-slate-400 mt-2 font-bold">Dashboard</p>
        </div>

        <SidebarNav />

        <div className="mt-auto p-10 border-t border-slate-100/50">
          <div className="mb-6">
            <p className="text-[9px] uppercase tracking-[0.2em] text-slate-500 mb-1 font-bold">Signed in as</p>
            <p className="text-[11px] text-slate-900 font-bold truncate">{(session as any).email}</p>
          </div>
          <SignOutButton />
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto glass-card h-full p-16">
        <div className="max-w-5xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
