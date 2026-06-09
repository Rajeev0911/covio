import { getSession } from "@/lib/auth-jwt";
import { redirect } from "next/navigation";
import { DashboardLayoutClient } from "@/components/dashboard/DashboardLayoutClient";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <DashboardLayoutClient email={(session as any).email}>
      {children}
    </DashboardLayoutClient>
  );
}
