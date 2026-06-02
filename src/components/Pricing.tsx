import { Check } from 'lucide-react';
import clsx from 'clsx';

type Plan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

const plans: Plan[] = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'Perfect for individuals and small projects.',
    features: ['Up to 3 projects', 'Community support', 'Basic analytics', '1 GB storage'],
    cta: 'Get started',
  },
  {
    name: 'Pro',
    price: '$29',
    period: 'per user / month',
    description: 'Everything growing teams need to move fast.',
    features: [
      'Unlimited projects',
      'Priority support',
      'Advanced analytics',
      '100 GB storage',
      'Custom integrations',
      'SSO & SAML',
    ],
    cta: 'Start free trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'tailored to you',
    description: 'Advanced security and dedicated support.',
    features: [
      'Everything in Pro',
      'Dedicated CSM',
      '99.99% uptime SLA',
      'Unlimited storage',
      'Custom contracts',
      'On-prem option',
    ],
    cta: 'Contact sales',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Start free, upgrade when you're ready. No hidden fees, no surprises.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={clsx(
                'relative rounded-2xl p-8',
                p.highlighted
                  ? 'bg-ink-900 text-white shadow-2xl shadow-brand-900/20 ring-1 ring-brand-500'
                  : 'bg-white text-ink-900 ring-1 ring-slate-200'
              )}
            >
              {p.highlighted && (
                <span className="absolute -top-3 right-8 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className={clsx('mt-2 text-sm', p.highlighted ? 'text-slate-300' : 'text-slate-600')}>
                {p.description}
              </p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold tracking-tight">{p.price}</span>
                <span className={clsx('text-sm', p.highlighted ? 'text-slate-400' : 'text-slate-500')}>
                  {p.period}
                </span>
              </div>

              <a
                href="#cta"
                className={clsx(
                  'mt-6 block rounded-lg px-4 py-2.5 text-center text-sm font-semibold transition',
                  p.highlighted
                    ? 'bg-brand-500 text-white hover:bg-brand-400'
                    : 'bg-ink-900 text-white hover:bg-ink-700'
                )}
              >
                {p.cta}
              </a>

              <ul className="mt-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check
                      className={clsx(
                        'mt-0.5 h-4 w-4 flex-shrink-0',
                        p.highlighted ? 'text-brand-300' : 'text-brand-600'
                      )}
                    />
                    <span className={clsx(p.highlighted ? 'text-slate-200' : 'text-slate-700')}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
