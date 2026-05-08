"use client";

import Link from "next/link";
import { useCart } from "../context/cart-context";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function CartPage() {
  const { items, totalItems, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-6xl px-6 py-24 text-slate-950">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-12 text-center shadow-sm shadow-slate-900/5">
          <p className="text-sm uppercase tracking-[0.35em] text-sky-600">Your cart is empty</p>
          <h1 className="mt-6 text-4xl font-black text-slate-950">No items added yet.</h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600">
            Browse the catalog and add instruments to your cart for review before checkout.
          </p>
          <Link href="/catalog" className="mt-8 inline-flex rounded-full bg-slate-950 px-8 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-24 text-slate-950">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr]">
        <section className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm shadow-slate-900/5">
            <p className="text-sm uppercase tracking-[0.35em] text-sky-600">Shopping cart</p>
            <h1 className="mt-4 text-4xl font-black text-slate-950">Review your selection</h1>
            <p className="mt-3 text-sm leading-7 text-slate-600">{totalItems} item{totalItems > 1 ? "s" : ""} in your cart.</p>
          </div>

          <div className="space-y-6">
            {items.map((item) => (
              <div key={item.product.slug} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/5">
                <div className="grid gap-6 lg:grid-cols-[0.9fr_0.4fr] lg:items-center">
                  <div className="flex items-start gap-6">
                    <img src={item.product.images[0]?.url} alt={item.product.images[0]?.altText || item.product.name} className="h-28 w-28 rounded-3xl object-cover" />
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em] text-slate-500">{item.product.tag}</p>
                      <h2 className="mt-3 text-2xl font-semibold text-slate-950">{item.product.name}</h2>
                      <p className="mt-2 text-sm leading-7 text-slate-600">{item.product.description}</p>
                    </div>
                  </div>
                  <div className="space-y-4 text-right">
                    <p className="text-xl font-semibold text-slate-950">{formatCurrency(item.product.price * item.quantity)}</p>
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.slug, Math.max(1, item.quantity - 1))}
                        className="h-10 w-10 rounded-full border border-slate-200 text-slate-950 transition hover:bg-slate-100"
                      >
                        −
                      </button>
                      <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.slug, item.quantity + 1)}
                        className="h-10 w-10 rounded-full border border-slate-200 text-slate-950 transition hover:bg-slate-100"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product.slug)}
                      className="text-sm font-semibold text-slate-500 transition hover:text-slate-900"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm shadow-slate-900/5">
          <p className="text-sm uppercase tracking-[0.35em] text-sky-600">Order summary</p>
          <div className="mt-6 space-y-4 text-slate-700">
            <div className="flex items-center justify-between text-sm">
              <span>Items</span>
              <span>{totalItems}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Estimated total</span>
              <span className="font-semibold text-slate-950">{formatCurrency(totalPrice)}</span>
            </div>
          </div>
          <button className="mt-8 w-full rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            Proceed to Checkout
          </button>
          <button
            type="button"
            onClick={clearCart}
            className="mt-4 w-full rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-50"
          >
            Clear cart
          </button>
        </aside>
      </div>
    </main>
  );
}
