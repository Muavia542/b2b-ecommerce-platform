"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "../context/cart-context";
import useProducts from "../hooks/useProducts";
import { categories } from "../data/products";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function ProductShowcase() {
  const [active, setActive] = useState("all");
  const products = useProducts();
  const { addToCart } = useCart();
  const filtered = useMemo(
    () => (active === "all" ? products : products.filter((product) => product.category === active)),
    [active, products]
  );

  return (
    <section id="products" className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-12 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-sky-600">Our Collection</p>
        <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">PRECISION INSTRUMENTS</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
          Every tool engineered for clinical excellence. ISO certified. Autoclave ready.
        </p>
      </div>

      <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category.slug}
            onClick={() => setActive(category.slug)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              active === category.slug
                ? "border-slate-900 bg-slate-950 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((product) => (
          <article key={product.slug} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm shadow-slate-900/5">
            <div className="relative overflow-hidden bg-slate-950">
              <img src={product.images?.[0]?.url} alt={product.name} className="h-64 w-full object-cover transition duration-500 hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-5 text-white">
                <span className="rounded-full bg-sky-600 px-3 py-1 text-xs uppercase tracking-[0.15em]">{product.tag}</span>
              </div>
            </div>
            <div className="space-y-4 p-6">
              <div className="flex items-center justify-between gap-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-500">{product.title}</p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-950">{product.name}</h3>
                </div>
                <p className="text-lg font-semibold text-slate-950">{formatCurrency(product.price)}</p>
              </div>
              <div className="grid gap-2 text-sm text-slate-600">
  {product.metrics?.map((metric) => (
    <span key={metric}>• {metric}</span>
  ))}
</div>

              <div className="flex items-center justify-between gap-4 text-sm text-slate-500">
  <div className="flex items-center gap-2">
    {Array.from({ length: 5 }).map((_, index) => (
      <span 
        key={index} 
        className={index < Math.round(product.rating || 0) ? "text-sky-600" : "text-slate-300"}
      >
        ★
      </span>
    ))}
    {/* Fixed line below: added ?. and || 0 */}
    <span>{product.rating?.toFixed(1) || "0.0"}</span>
  </div>
  {/* Fixed line below: added fallback for reviews too */}
  <span>{product.reviews || 0} reviews</span>
</div>

              <div className="flex flex-wrap gap-3 pt-3">
                <Link href={`/product/${product.slug}`} className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
                  View Details
                </Link>
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-900 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  Quick Add
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
