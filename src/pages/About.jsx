import {
  BriefcaseBusiness,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
} from "lucide-react";

export default function About() {
  const features = [
    {
      title: "Smart job discovery",
      description:
        "Find relevant roles quickly with clear categories and focused job details.",
      icon: BriefcaseBusiness,
    },
    {
      title: "Simple hiring",
      description:
        "Recruiters can post opportunities and manage applications from one place.",
      icon: UsersRound,
    },
    {
      title: "Trusted process",
      description:
        "Transparent application tracking keeps candidates and employers informed.",
      icon: ShieldCheck,
    },
  ];

  return (
    <main
      id="about"
      className="relative overflow-hidden bg-slate-50 text-slate-900"
    >
      <section className="relative px-4 py-16 sm:px-6 lg:py-24">
        <div className="pointer-events-none absolute left-0 top-0 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-200/60 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 translate-x-1/3 translate-y-1/3 rounded-full bg-emerald-100 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-green-700 shadow-sm">
                <Sparkles size={14} /> About RecruitPro
              </span>

              <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Connecting great talent with meaningful work.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                RecruitPro makes recruitment simpler, faster, and more
                transparent. We help talented professionals discover
                opportunities while giving companies the tools to grow their
                teams.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-800">
                  <CheckCircle2 size={16} /> Simple for candidates
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-slate-200/70 px-4 py-2 text-sm font-bold text-slate-700">
                  <CheckCircle2 size={16} /> Powerful for recruiters
                </span>
              </div>
            </div>

            <aside className="relative">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-green-200/70 to-emerald-100/40 blur-xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-gradient-to-br from-green-950 via-green-900 to-slate-950 p-7 text-white shadow-2xl shadow-green-950/15 sm:p-10">
                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[38px] border-white/5" />

                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-green-300 ring-1 ring-white/10">
                  <Target size={24} />
                </span>

                <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-green-300">
                  Our mission
                </p>
                <h2 className="mt-3 text-3xl font-bold leading-tight">
                  Remove friction from the hiring journey.
                </h2>
                <p className="mt-5 text-sm leading-7 text-green-50/70">
                  We connect the right people with the right opportunities
                  through clear communication, thoughtful tools, and a secure,
                  user-friendly experience.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-2xl font-bold text-green-300">Fast</p>
                    <p className="mt-1 text-xs text-green-50/60">
                      Application process
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-2xl font-bold text-green-300">Clear</p>
                    <p className="mt-1 text-xs text-green-50/60">
                      Hiring experience
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3 lg:mt-20">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-green-300 hover:shadow-xl hover:shadow-green-950/5"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-700 transition duration-300 group-hover:bg-green-700 group-hover:text-white">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-6 text-xl font-bold text-slate-950">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
