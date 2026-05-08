import { notFound } from "next/navigation";
import CategoryProductGrid from "../../components/CategoryProductGrid";
import { categoryData } from "../../data/products";

export function generateStaticParams() {
  return categoryData.map((category) => ({ slug: category.slug }));
}

export default async function ProductCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const category = categoryData.find((item) => item.slug === resolvedParams.slug);

  if (!category) {
    notFound();
  }

  return (
    <main className="bg-white text-slate-950">
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.35em] text-sky-600">{category.title}</p>
          <h1 className="text-5xl font-black tracking-tight sm:text-6xl">{category.title} Equipment</h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-600">
            {category.description} Browse the products designed for this specialty and explore clinical-grade performance across the range.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <CategoryProductGrid categorySlug={category.slug} />
      </section>
    </main>
  );
}
