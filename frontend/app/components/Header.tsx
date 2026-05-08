"use client";

import Link from "next/link";
import { useCart } from "../context/cart-context";

const menu = [
  { label: "Features", href: "#features" },
  { label: "Products", href: "/catalog" },
  { label: "Catalog", href: "/catalog" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "#testimonials" },
];

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 text-sm font-medium text-slate-900">
        <Link href="/" className="flex items-center gap-3 text-slate-950">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-sky-500 text-xl text-white shadow-lg shadow-sky-500/20">
            🦷
          </span>
          <span className="text-base font-semibold tracking-tight">PrecisionDent</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {menu.map((item) => (
            <Link key={item.label} href={item.href} className="transition hover:text-sky-600">
              {item.label}
            </Link>
          ))}
          <div className="relative group">
            <button className="flex items-center gap-2 transition hover:text-sky-600">
              Products
              <span className="text-sm">▾</span>
            </button>
            <div className="absolute right-0 top-full mt-3 hidden w-48 flex-col rounded-3xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-900/5 group-hover:flex">
              <Link href="/products/dental-surgery" className="rounded-2xl px-3 py-2 text-sm transition hover:bg-slate-100">
                Dental Surgery
              </Link>
              <Link href="/products/dental-implant" className="rounded-2xl px-3 py-2 text-sm transition hover:bg-slate-100">
                Dental Implant
              </Link>
              <Link href="/products/orthodontic" className="rounded-2xl px-3 py-2 text-sm transition hover:bg-slate-100">
                Orthodontic
              </Link>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/about" className="hidden rounded-full border border-slate-200 px-5 py-2 text-slate-900 transition hover:border-slate-300 hover:bg-slate-50 md:inline-flex">
            About Us
          </Link>
          <Link href="/cart" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 text-slate-900 transition hover:border-slate-300 hover:bg-slate-50">
            Cart
            {totalItems > 0 ? (
              <span className="inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-semibold text-white">
                {totalItems}
              </span>
            ) : null}
          </Link>
          <a href="#contact" className="rounded-full bg-sky-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-sky-700">
            Order Now
          </a>
        </div>
      </div>
    </header>
  );
}
