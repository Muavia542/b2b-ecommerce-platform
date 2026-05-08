export default function AboutPage() {
  return (
    <main className="bg-white text-slate-950">
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
        <div className="grid gap-16 lg:grid-cols-[0.95fr_0.85fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-sky-600">About</p>
            <h1 className="text-5xl font-black tracking-tight sm:text-6xl">PrecisionDent at a glance</h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              We build instrument systems for clinics, surgeons and dental teams who demand exacting performance, elegant ergonomics, and long-term reliability.
            </p>
          </div>
          <div className="rounded-[3rem] border border-slate-200 bg-slate-50 p-10 shadow-sm shadow-slate-900/5">
            <p className="text-slate-500">Founded to support specialist clinics and hospital procurement teams, PrecisionDent combines Swiss-inspired engineering with modern manufacturing to deliver premium dental instruments and diagnostic systems.</p>
          </div>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-10 shadow-sm shadow-slate-900/5">
            <h2 className="text-2xl font-semibold text-slate-950">Our Mission</h2>
            <p className="mt-4 text-slate-600 leading-8">
              To equip dental professionals with tools that elevate clinical precision, shorten treatment time, and create confidence in every procedure.
            </p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-10 shadow-sm shadow-slate-900/5">
            <h2 className="text-2xl font-semibold text-slate-950">Our Promise</h2>
            <p className="mt-4 text-slate-600 leading-8">
              We commit to delivering durable, certified instruments with clear pricing and dependable support for hospitals, surgeons, and clinics.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
