import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function CTA() {
  const [email, setEmail] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="cta" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink-900 via-brand-900 to-brand-700 px-8 py-16 text-center sm:px-16">
          <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-fuchsia-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-brand-400/30 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to ship faster?
            </h2>
            <p className="mt-4 text-lg text-slate-200">
              Join thousands of teams already building better products with Nimbus. Get started in
              under a minute.
            </p>

            {submitted ? (
              <div className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full bg-green-500/20 px-5 py-3 text-sm font-semibold text-green-200 ring-1 ring-green-400/30">
                <CheckCircle2 className="h-5 w-5" />
                Thanks! Check your inbox to confirm.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full flex-1 rounded-lg border-0 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 ring-1 ring-white/20 focus:ring-2 focus:ring-brand-300 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-ink-900 transition hover:bg-slate-100"
                >
                  Get started
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}

            <p className="mt-4 text-xs text-slate-400">No credit card required · Cancel anytime</p>
          </div>
        </div>
      </div>
    </section>
  );
}
