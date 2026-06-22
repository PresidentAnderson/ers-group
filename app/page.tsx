const services = [
  {
    title: "Strategy & Advisory",
    description:
      "Clear-eyed guidance that turns complex challenges into actionable roadmaps your team can execute with confidence.",
    icon: "◆",
  },
  {
    title: "Operations & Delivery",
    description:
      "Hands-on execution that keeps projects on schedule, on budget, and aligned to the outcomes that matter most.",
    icon: "▲",
  },
  {
    title: "Technology & Systems",
    description:
      "Modern, dependable systems built to scale — engineered for performance, security, and long-term maintainability.",
    icon: "●",
  },
];

const stats = [
  { value: "15+", label: "Years of experience" },
  { value: "200+", label: "Projects delivered" },
  { value: "98%", label: "Client retention" },
  { value: "24/7", label: "Support & response" },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-gradient-to-br from-cyan-400 to-blue-600 text-sm font-bold text-black">
              E
            </span>
            <span>ERS Group</span>
          </a>
          <div className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#services" className="transition hover:text-white">Services</a>
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </div>
          <a
            href="#contact"
            className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-white/90"
          >
            Get in touch
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="top"
        className="relative overflow-hidden px-6 py-28 sm:py-36"
      >
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute right-0 top-40 h-[300px] w-[300px] rounded-full bg-cyan-400/10 blur-[100px]" />
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            Trusted by organizations that can&apos;t afford to fail
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
            Reliable solutions,
            <br />
            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              delivered with precision.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/60">
            ERS Group partners with teams to solve hard problems across strategy,
            operations, and technology — and we stay until the job is done right.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#contact"
              className="w-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 px-7 py-3 font-medium text-black transition hover:opacity-90 sm:w-auto"
            >
              Start a conversation
            </a>
            <a
              href="#services"
              className="w-full rounded-full border border-white/15 px-7 py-3 font-medium text-white/80 transition hover:bg-white/5 sm:w-auto"
            >
              Explore our services
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-12">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 text-center md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold sm:text-4xl">{s.value}</div>
              <div className="mt-1 text-sm text-white/50">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              What we do
            </h2>
            <p className="mt-4 text-white/60">
              Three disciplines, one standard: work that holds up under pressure.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition hover:border-white/20 hover:bg-white/[0.04]"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 text-lg text-cyan-300">
                  {service.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Built on accountability
            </h2>
            <p className="mt-6 text-white/60">
              We started ERS Group on a simple idea: clients deserve a partner who
              treats their problems as their own. No hand-offs, no excuses — just
              senior people who own the outcome from kickoff to delivery.
            </p>
            <p className="mt-4 text-white/60">
              That principle shapes everything we do, from how we scope work to how
              we show up when things get hard.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-block rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white/80 transition hover:bg-white/5"
            >
              Work with us →
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Senior-led teams", "The people who scope your work are the people who do it."],
              ["Transparent process", "Clear milestones, honest status, no surprises."],
              ["Outcome-focused", "We measure success by your results, not our hours."],
              ["Long-term partners", "Most of our work comes from clients who come back."],
            ].map(([title, body]) => (
              <div
                key={title}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
              >
                <div className="text-sm font-semibold">{title}</div>
                <div className="mt-2 text-xs leading-relaxed text-white/50">{body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contact */}
      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-600/15 to-cyan-400/5 p-10 text-center sm:p-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s build something dependable.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/60">
            Tell us what you&apos;re trying to solve. We&apos;ll tell you honestly
            whether we&apos;re the right team for it.
          </p>
          <a
            href="mailto:hello@ersgroup.com"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-medium text-black transition hover:bg-white/90"
          >
            hello@ersgroup.com
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-white/40 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded bg-gradient-to-br from-cyan-400 to-blue-600 text-xs font-bold text-black">
              E
            </span>
            <span>ERS Group</span>
          </div>
          <p>© {new Date().getFullYear()} ERS Group. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
