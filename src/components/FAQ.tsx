import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

type QA = { q: string; a: string };

const faqs: QA[] = [
  {
    q: 'How does the 14-day free trial work?',
    a: 'You get full access to every Pro feature for 14 days, no credit card required. When the trial ends you can pick a plan or stay on the free Starter tier.',
  },
  {
    q: 'Can I change plans at any time?',
    a: 'Absolutely. Upgrade, downgrade, or cancel from your billing dashboard in a single click. Prorated charges or credits are applied automatically.',
  },
  {
    q: 'Do you offer discounts for non-profits or education?',
    a: "Yes — verified non-profits, students, and educators get 50% off all paid plans. Reach out to our team and we'll get you set up.",
  },
  {
    q: 'Is my data secure?',
    a: 'Nimbus is SOC 2 Type II compliant. All data is encrypted at rest and in transit, and we run regular third-party penetration tests.',
  },
  {
    q: 'What integrations do you support?',
    a: 'We integrate natively with 100+ tools including GitHub, Slack, Linear, Figma, and Notion, plus a full REST API and webhooks for anything custom.',
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Everything you need to know. Can't find an answer?{' '}
            <a href="#" className="font-semibold text-brand-600 hover:text-brand-700">
              Contact us
            </a>
            .
          </p>
        </div>

        <div className="mt-12 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {faqs.map((f, i) => {
            const open = openIdx === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpenIdx(open ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold text-ink-900">{f.q}</span>
                  <ChevronDown
                    className={clsx(
                      'h-5 w-5 flex-shrink-0 text-slate-500 transition-transform',
                      open && 'rotate-180'
                    )}
                  />
                </button>
                {open && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">{f.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
