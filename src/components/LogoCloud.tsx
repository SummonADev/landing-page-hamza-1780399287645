const companies = ['Acme', 'Globex', 'Initech', 'Umbrella', 'Stark', 'Wayne'];

export default function LogoCloud() {
  return (
    <section className="border-y border-slate-100 bg-slate-50/50">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <p className="text-center text-sm font-medium text-slate-500">
          Trusted by fast-moving teams at
        </p>
        <div className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {companies.map((c) => (
            <div
              key={c}
              className="text-center text-2xl font-bold tracking-tight text-slate-400 transition hover:text-slate-600"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
