import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-[600px] w-[1100px] -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-100 via-brand-50 to-transparent blur-3xl" />
        <div className="absolute top-40 right-0 h-72 w-72 rounded-full bg-fuchsia-200/40 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            <Sparkles className="h-3.5 w-3.5" />
            Now with AI-powered insights
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-ink-900 sm:text-6xl">
            Ship faster with{' '}
            <span className="bg-gradient-to-r from-brand-600 to-fuchsia-500 bg-clip-text text-transparent">
              confidence
            </span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl">
            Nimbus is the all-in-one platform that helps modern teams plan, build, and launch
            products customers love — without the chaos.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#cta"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700"
            >
              Start free trial
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-ink-900 transition hover:bg-slate-50"
            >
              See features
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-green-500" /> No credit card
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-green-500" /> 14-day free trial
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-green-500" /> Cancel anytime
            </span>
          </div>
        </div>

        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-brand-900/10">
            <div className="overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 to-ink-900">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-3 text-xs text-slate-400">app.nimbus.io / dashboard</span>
              </div>
              <div className="grid grid-cols-3 gap-4 p-6">
                <div className="col-span-1 space-y-2">
                  <div className="h-3 w-20 rounded bg-white/20" />
                  <div className="h-2 w-28 rounded bg-white/10" />
                  <div className="mt-4 space-y-2">
                    <div className="h-8 rounded bg-brand-500/30" />
                    <div className="h-8 rounded bg-white/10" />
                    <div className="h-8 rounded bg-white/10" />
                    <div className="h-8 rounded bg-white/10" />
                  </div>
                </div>
                <div className="col-span-2 space-y-3">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-lg bg-white/5 p-4">
                      <div className="h-2 w-12 rounded bg-white/20" />
                      <div className="mt-2 h-5 w-16 rounded bg-white/40" />
                    </div>
                    <div className="rounded-lg bg-white/5 p-4">
                      <div className="h-2 w-12 rounded bg-white/20" />
                      <div className="mt-2 h-5 w-20 rounded bg-brand-400/70" />
                    </div>
                    <div className="rounded-lg bg-white/5 p-4">
                      <div className="h-2 w-12 rounded bg-white/20" />
                      <div className="mt-2 h-5 w-14 rounded bg-fuchsia-400/70" />
                    </div>
                  </div>
                  <div className="flex h-40 items-end gap-2 rounded-lg bg-white/5 p-4">
                    {[40, 65, 50, 80, 55, 90, 70, 95, 60, 78, 88, 72].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-brand-500 to-fuchsia-400"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-float absolute -left-6 -bottom-6 hidden rounded-xl border border-slate-200 bg-white p-4 shadow-xl sm:block">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink-900">Deploy successful</p>
                <p className="text-xs text-slate-500">v2.4.1 · 12 seconds ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
