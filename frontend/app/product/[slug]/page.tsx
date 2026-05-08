import { notFound } from "next/navigation";
import ProductDetailClient from "../../components/ProductDetailClient";
import { products } from "../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const product = products.find((item) => item.slug === resolvedParams.slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient slug={resolvedParams.slug} fallbackProduct={product} />;
}
