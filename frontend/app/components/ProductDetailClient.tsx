"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "../context/cart-context";
import type { Product } from "../data/products";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function ProductDetailClient({
  slug,
  fallbackProduct,
}: {
  slug: string;
  fallbackProduct: Product;
}) {
  const [product, setProduct] = useState<Product>(fallbackProduct);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    let active = true;

    setLoading(true);
    fetch(`${API_BASE}/api/products/slug/${slug}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load product");
        }
        return res.json();
      })
      .then((data) => {
        if (active && data) {
          setProduct(data);
        }
      })
      .catch(() => {
        // fallback to static data
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <section className="mx-auto max-w-6xl px-6 py-20 text-slate-950">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-sky-600">Product detail</p>
            <h1 className="text-5xl font-black tracking-tight sm:text-6xl">{product.name}</h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-600">{product.description}</p>
            <div className="flex flex-wrap gap-3 text-sm text-slate-500">
              <span className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2">{product.tag}</span>
              <span className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2">{product.title}</span>
              <span className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2">Category: {product.category}</span>
            </div>
          </div>

          <div className="grid gap-6 rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm shadow-slate-900/5">
            <div className="grid gap-4 sm:grid-cols-2">
              {product.metrics?.map((metric) => (
                <div key={metric} className="rounded-3xl bg-white p-4 text-slate-700 shadow-sm shadow-slate-900/5">
                  <p className="text-sm text-slate-500">{metric}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {product.features?.map((feature) => (
                <div key={feature} className="rounded-3xl bg-white p-4 text-slate-700 shadow-sm shadow-slate-900/5">
                  <p className="text-sm">{feature}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Price</p>
                <p className="mt-2 text-4xl font-semibold text-slate-950">{formatCurrency(product.price)}</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 text-slate-900 transition hover:bg-slate-100"
                >
                  −
                </button>
                <span className="min-w-[2rem] text-center text-lg font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 text-slate-900 transition hover:bg-slate-100"
                >
                  +
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => addToCart(product, quantity)}
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Add to Cart
              </button>
              <Link
                href="/cart"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-50"
              >
                View Cart
              </Link>
            </div>
          </div>

          {loading && <p className="text-sm text-slate-500">Loading latest product data…</p>}
        </div>

        <aside className="rounded-[3rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-2xl shadow-slate-900/10">
          <div className="space-y-6">
            <img src={product.images?.[0]?.url} alt={product.images?.[0]?.altText || product.name} className="h-96 w-full rounded-[2rem] object-cover" />
            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-sky-300">Details</p>
              <dl className="mt-4 grid gap-4 text-sm text-slate-200">
                {Object.entries(product.attributes || {}).map(([key, value]) => (
                  <div key={key} className="rounded-3xl bg-slate-900/80 p-4">
                    <dt className="text-slate-400">{key}</dt>
                    <dd className="mt-1 text-base font-semibold text-white">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
