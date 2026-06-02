import { Star } from 'lucide-react';

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      'Nimbus cut our release cycle from two weeks to two days. The whole team is more productive, and our customers can feel the difference.',
    name: 'Sarah Chen',
    role: 'VP Engineering, Linear',
    initials: 'SC',
  },
  {
    quote:
      "I've used every tool on the market. Nimbus is the first one that actually feels like it was designed for how modern teams work.",
    name: 'Marcus Okafor',
    role: 'Head of Product, Stripe',
    initials: 'MO',
  },
  {
    quote:
      'The automations alone save us 20+ hours a week. We onboarded the entire org in a single afternoon — no training needed.',
    name: 'Priya Patel',
    role: 'CTO, Notion',
    initials: 'PP',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            Loved by teams everywhere
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Don't take our word for it — hear from the people who use Nimbus every day.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-100"
            >
              <div>
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="mt-4 text-base leading-relaxed text-ink-700">
                  "{t.quote}"
                </blockquote>
              </div>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-fuchsia-500 text-sm font-semibold text-white">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink-900">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
