import { ProductsCatalogLayout } from "@/components/sections/products-catalog-layout";
import { ProductsPageHero } from "@/components/sections/products-page-hero";

export default function ProductsPage() {
  return (
    <main>
      <ProductsPageHero />
      <ProductsCatalogLayout />
    </main>
  );
}
