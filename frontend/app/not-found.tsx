import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-6 py-24 text-center">
      <div className="max-w-xl rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm shadow-slate-900/5">
        <p className="text-sm uppercase tracking-[0.35em] text-slate-600">Page not found</p>
        <h1 className="mt-4 text-4xl font-black text-slate-950">We couldn’t find that page.</h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          The page you were looking for may have moved or no longer exists.
        </p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-sky-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-sky-500">
          Return home
        </Link>
      </div>
    </main>
  );
}
