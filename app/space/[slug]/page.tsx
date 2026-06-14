import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { InteriorDesignTheme } from "@/components/portfolio/themes/InteriorDesignTheme";
import { FlatTheme } from "@/components/portfolio/themes/FlatTheme";
import { PGTheme } from "@/components/portfolio/themes/PGTheme";
import { GeneralTheme } from "@/components/portfolio/themes/GeneralTheme";

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const portfolio = await prisma.portfolio.findUnique({
    where: { slug },
    include: {
      projects: { orderBy: { createdAt: "desc" } },
      sections: { orderBy: { order: "asc" } },
      testimonials: { orderBy: { order: "asc" } },
      faqs: { orderBy: { order: "asc" } },
      footerLinks: { orderBy: { order: "asc" } },
      processSteps: { orderBy: { order: "asc" } },
    },
  });

  if (!portfolio) notFound();

  // Explicitly cast to ensure type compatibility with the generic themes
  const themeData = portfolio as any;

  switch (portfolio.category) {
    case "PG":
      return <PGTheme portfolio={themeData} />;
    case "Flat":
      return <FlatTheme portfolio={themeData} />;
    case "General":
      return <GeneralTheme portfolio={themeData} />;
    case "Interior Design":
    default:
      return <InteriorDesignTheme portfolio={themeData} />;
  }
}
