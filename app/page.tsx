import { getAllPortfolios } from "@/actions/portfolio";
import { MarketplaceClient } from "@/components/portfolio/MarketplaceClient";

export default async function MarketplacePage() {
  const portfolios = await getAllPortfolios();

  return <MarketplaceClient portfolios={portfolios} />;
}
