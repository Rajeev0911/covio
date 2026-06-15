import { getSession } from "@/lib/auth-jwt";
import { redirect } from "next/navigation";
import { DashboardLayoutClient } from "@/components/dashboard/DashboardLayoutClient";
import { prisma } from "@/lib/prisma";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: (session as any).userId },
    include: { portfolio: { select: { slug: true } } }
  });

  return (
    <DashboardLayoutClient 
      email={(session as any).email} 
      slug={user?.portfolio?.slug || null}
    >
      {children}
    </DashboardLayoutClient>
  );
}
