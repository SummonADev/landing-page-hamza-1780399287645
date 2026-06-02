import { Zap, Shield, BarChart3, Workflow, GitBranch, Globe } from 'lucide-react';

type Feature = {
  icon: any;
  title: string;
  desc: string;
};

const features: Feature[] = [
  {
    icon: Zap,
    title: 'Lightning fast',
    desc: 'Built on a modern edge stack so your team experiences instant feedback at every step.',
  },
  {
    icon: Shield,
    title: 'Enterprise security',
    desc: 'SOC 2 Type II compliant with SSO, audit logs, and granular role-based permissions.',
  },
  {
    icon: BarChart3,
    title: 'Real-time analytics',
    desc: 'Track the metrics that matter with dashboards that update the moment data changes.',
  },
  {
    icon: Workflow,
    title: 'Powerful automations',
    desc: 'Connect 100+ tools and automate the repetitive work so your team can focus on shipping.',
  },
  {
    icon: GitBranch,
    title: 'Version control',
    desc: 'Branch, review, and roll back changes with confidence — every action is fully auditable.',
  },
  {
    icon: Globe,
    title: 'Global by default',
    desc: 'Deploy to a 30+ region edge network and serve customers wherever they are in milliseconds.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            Everything you need to ship great products
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            From planning to deployment, Nimbus gives your team the tools to move fast without
            breaking things.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group rounded-2xl border border-slate-100 bg-white p-6 transition hover:border-brand-200 hover:shadow-lg hover:shadow-brand-600/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
