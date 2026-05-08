"use client";

import Link from "next/link";
import { useCart } from "../context/cart-context";
import useProducts from "../hooks/useProducts";

export default function CategoryProductGrid({ categorySlug }: { categorySlug: string }) {
  const products = useProducts();
  const { addToCart } = useCart();
  const categoryItems = products.filter((product) => product.categorySlug === categorySlug);

  if (categoryItems.length === 0) {
    return <p className="text-slate-500">No products found for this category.</p>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {categoryItems.map((product) => (
        <article key={product.slug} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm shadow-slate-900/5">
          <img src={product.images?.[0]?.url} alt={product.images?.[0]?.altText ?? product.name} className="h-64 w-full object-cover" />
          <div className="p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{product.tag}</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-950">{product.name}</h2>
            <p className="mt-3 text-sm text-slate-600">{product.description}</p>
            <div className="mt-4 flex items-center justify-between gap-4">
              <span className="text-lg font-semibold text-slate-950">
                {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(product.price)}
              </span>
              <Link href={`/product/${product.slug}`} className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500">
                View Details
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 transition hover:border-slate-300 hover:bg-slate-50"
              >
                Quick Add
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
