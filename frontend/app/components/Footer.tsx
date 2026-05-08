import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-900">PrecisionDent</p>
          <p className="mt-2 text-sm">Dental instruments engineered for clinics, surgeons, and healthcare professionals.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <Link href="/catalog" className="transition hover:text-slate-950">
            Catalog
          </Link>
          <Link href="/about" className="transition hover:text-slate-950">
            About
          </Link>
          <a href="#contact" className="transition hover:text-slate-950">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
