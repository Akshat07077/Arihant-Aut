import { ProductCustomersAlsoViewed } from "@/components/sections/product-customers-also-viewed";
import { ProductDetailHero } from "@/components/sections/product-detail-hero";
import { ProductDetailOverview } from "@/components/sections/product-detail-overview";
import {
  getProductBody,
  getProductHero,
  getRelatedProducts,
  PRODUCT_SLUGS,
} from "@/lib/product-detail";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductHero(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.title,
    description: `${product.model} — ${product.eyebrow}`,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductHero(slug);
  if (!product) notFound();
  const body = getProductBody(slug);
  const related = getRelatedProducts(slug);

  return (
    <main>
      <ProductDetailHero product={product} />
      <ProductDetailOverview body={body} />
      <ProductCustomersAlsoViewed items={related} />
    </main>
  );
}
