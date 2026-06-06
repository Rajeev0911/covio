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
    <div className="flex h-screen bg-[#fdfdfc] overflow-hidden">
      <aside className="w-72 shrink-0 border-r border-stone-100 bg-white flex flex-col h-full">
        <div className="py-12 px-10">
          <Link href="/" className="font-display text-4xl font-bold tracking-tighter block text-black">
            Covio
          </Link>
          <p className="text-[9px] uppercase tracking-[0.4em] text-stone-400 mt-2 font-bold">Studio Manager</p>
        </div>

        <SidebarNav />

        <div className="border-t border-stone-100 p-10 bg-white">
          <div className="mb-6">
            <p className="text-[9px] uppercase tracking-[0.2em] text-stone-500 mb-1 font-bold">Signed in as</p>
            <p className="text-[11px] text-black font-bold truncate">{(session as any).email}</p>
          </div>
          <SignOutButton />
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto h-full p-16">
        <div className="max-w-5xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
