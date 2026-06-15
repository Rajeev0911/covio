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
      spaces: { orderBy: { createdAt: "desc" } },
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

  // if (portfolio.category === "Interior Designers & Architects") {
  //   return <InteriorDesignTheme portfolio={themeData} />;
  // }
  // if (portfolio.category === "PGs & Coliving") {
  //   return <PGTheme portfolio={themeData} />;
  // }
  // if (portfolio.category === "Apartments & Rentals") {
  //   return <FlatTheme portfolio={themeData} />;
  // }

  // Use GeneralTheme for all categories as requested
  return <GeneralTheme portfolio={themeData} />;
}
