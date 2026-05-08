import Link from "next/link";
import FeatureTabs from "./components/FeatureTabs";
import ProductShowcase from "./components/ProductShowcase";

export default function HomePage() {
  return (
    <main className="bg-white text-slate-950">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.16),_transparent_25%)]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-28 lg:py-32">
          <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="max-w-2xl space-y-8">
              <p className="inline-flex items-center gap-3 rounded-full border border-sky-200/80 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700">
                <span className="text-base">✨</span> Precision Series XT-900
              </p>
              <h1 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">
                ENGINEERED <span className="block text-sky-600">FOR PERFECTION</span>
              </h1>
              <p className="max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
                Swiss-precision dental instruments trusted by 2,400+ clinics across 140 countries. Zero compromise.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#products" className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                  Shop Now
                </a>
                <Link href="/catalog" className="inline-flex items-center justify-center rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-50">
                  View Catalog
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">CE & ISO Certified</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">140+ Countries</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">25 Years Heritage</p>
                </div>
              </div>
            </div>

            <div className="relative isolate overflow-hidden rounded-[3rem] bg-slate-950 px-8 py-12 text-white shadow-2xl shadow-slate-900/20 sm:p-12">
              <div className="absolute inset-x-0 top-0 h-24 bg-sky-500/10" />
              <div className="relative grid gap-8">
                <div className="grid gap-6">
                  <span className="text-sm uppercase tracking-[0.3em] text-sky-300">Precision instrument</span>
                  <h2 className="text-4xl font-semibold tracking-tight">MEET THE XT-900</h2>
                  <p className="max-w-lg text-base leading-8 text-slate-300">
                    A flagship turbine delivering unmatched clinical performance and surgical confidence in every rotation.
                  </p>
                </div>
                <div className="grid gap-5 rounded-[2rem] border border-white/10 bg-white/5 p-6">
                  <div className="grid gap-4 sm:grid-cols-[0.85fr_1fr] sm:items-end">
                    <div className="space-y-2">
                      <p className="text-sm uppercase tracking-[0.28em] text-slate-300">Key metrics</p>
                      <div className="rounded-3xl bg-slate-950/70 p-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <p className="text-3xl font-semibold">420K</p>
                            <p className="text-sm text-slate-400">RPM</p>
                          </div>
                          <div>
                            <p className="text-3xl font-semibold">0.01</p>
                            <p className="text-sm text-slate-400">mm Tolerance</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-3xl bg-slate-900/90 p-4 text-center">
                      <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Service Lifespan</p>
                      <p className="mt-2 text-3xl font-semibold">10K hrs</p>
                    </div>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                    <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Starting from</p>
                    <div className="mt-3 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-2xl font-semibold">$2,499</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/20">Add to Cart</button>
                        <Link href="/catalog" className="rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-400">
                          View All
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-sky-600">Flagship Instrument</p>
            <h2 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">MEET THE XT-900</h2>
            <div className="rounded-[3rem] border border-slate-200 bg-slate-50 p-8 shadow-sm shadow-slate-900/5">
              <div className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1542144612-1c7f4b6a7e04?auto=format&fit=crop&w=1200&q=80"
                  alt="XT-900 Elite Turbine"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <button className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white">Overview</button>
              <button className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm text-slate-700 transition hover:border-slate-300">Materials</button>
              <button className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm text-slate-700 transition hover:border-slate-300">Precision</button>
            </div>
            <div className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm shadow-slate-900/5">
              <h3 className="text-3xl font-semibold text-slate-950">The Instrument Redefined</h3>
              <p className="text-base leading-8 text-slate-600">
                The XT-900 is not a tool — it is a statement. Engineered over 4 years of research, it delivers unmatched clinical performance in a body sculpted from aerospace-grade titanium. Every curve, every bearing, every surface has been obsessively optimized.
              </p>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-3xl bg-slate-50 p-4 text-center">
                  <p className="text-3xl font-semibold text-slate-950">420K</p>
                  <p className="text-sm text-slate-500">Max Turbine Speed</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 text-center">
                  <p className="text-3xl font-semibold text-slate-950">0.01mm</p>
                  <p className="text-sm text-slate-500">Machining Tolerance</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 text-center">
                  <p className="text-3xl font-semibold text-slate-950">10K hrs</p>
                  <p className="text-sm text-slate-500">Service Lifespan</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 text-center">
                  <p className="text-3xl font-semibold text-slate-950">135°C</p>
                  <p className="text-sm text-slate-500">Autoclave-Ready</p>
                </div>
              </div>
            </div>
            <FeatureTabs />
          </div>
        </div>
      </section>

      <ProductShowcase />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-sky-600">The complete arsenal</p>
            <h2 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">PRECISION COMPONENTS</h2>
            <p className="text-base leading-8 text-slate-600">
              Every system component is designed to support the workflow of dental clinics, surgeons, and specialty practitioners.
            </p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm shadow-slate-900/5">
            <h3 className="text-xl font-semibold text-slate-950">Ceramic Bearings</h3>
            <p className="mt-3 text-slate-600">Smooth operation under extreme load with long-term rotational consistency.</p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm shadow-slate-900/5">
            <h3 className="text-xl font-semibold text-slate-950">Titanium Core</h3>
            <p className="mt-3 text-slate-600">Lightweight and durable construction for surgical comfort and precision handling.</p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm shadow-slate-900/5">
            <h3 className="text-xl font-semibold text-slate-950">Auto-Chuck System</h3>
            <p className="mt-3 text-slate-600">Reliable bur retention and fast tool changes for uninterrupted clinical efficiency.</p>
          </div>
        </div>
      </section>

      <section id="testimonials" className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-[3rem] border border-slate-200 bg-slate-950 px-10 py-14 text-white shadow-2xl shadow-slate-900/10 sm:px-12">
          <div className="grid gap-10 lg:grid-cols-4">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-sky-400">Trusted worldwide</p>
              <h2 className="text-4xl font-black tracking-tight">CLINICAL EXCELLENCE</h2>
              <p className="text-base leading-8 text-slate-300">
                PrecisionDent instruments are used by premium surgical teams and high-performance clinics across the globe.
              </p>
            </div>
            <div className="space-y-4 rounded-[2rem] bg-slate-900/80 p-8">
              <p className="text-3xl font-semibold">2,400+</p>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Clinics Worldwide</p>
            </div>
            <div className="space-y-4 rounded-[2rem] bg-slate-900/80 p-8">
              <p className="text-3xl font-semibold">140</p>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Countries Served</p>
            </div>
            <div className="space-y-4 rounded-[2rem] bg-slate-900/80 p-8">
              <p className="text-3xl font-semibold">98.7%</p>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-[3rem] bg-sky-600 px-8 py-14 text-white shadow-2xl shadow-sky-500/20 sm:px-12">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-sky-100">Ready to elevate your practice?</p>
              <h2 className="mt-4 text-4xl font-black tracking-tight">ELEVATE YOUR PRACTICE</h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-sky-100/90">
                Get in touch with our sales team for a custom enterprise proposal, product catalog, or clinic integration support.
              </p>
            </div>
            <div className="space-y-4 rounded-[2rem] border border-white/15 bg-white/10 p-8 text-slate-900 shadow-xl shadow-slate-950/10">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-200">Contact</p>
              <p className="text-lg font-semibold">sales@precisiondent.com</p>
              <p className="text-sm text-slate-200">Our team responds within one business day.</p>
              <a href="mailto:sales@precisiondent.com" className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100">
                Email Sales
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
