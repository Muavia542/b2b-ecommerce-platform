import Link from "next/link";
import { products } from "../data/products";

export default function CatalogPage() {
  return (
    <main className="bg-white text-slate-950">
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-sky-600">Catalog</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Explore Our Full Range</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
            Discover precision instruments, surgical systems, scanners and orthodontic solutions curated for modern dental practices.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <article key={product.id} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm shadow-slate-900/5">
              <img src={product.images?.[0]?.url} alt={product.images?.[0]?.altText ?? product.name} className="h-64 w-full object-cover" />
              <div className="p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{product.tag}</p>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950">{product.name}</h2>
                <p className="mt-3 text-sm text-slate-600">{product.description}</p>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <span className="text-lg font-semibold text-slate-950">
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "USD",
                      maximumFractionDigits: 0,
                    }).format(product.price)}
                  </span>
                  <Link href={`/products/${product.slug}`} className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500">
                    Shop {product.title}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
