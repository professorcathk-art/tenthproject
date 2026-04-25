export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-10 text-sm leading-relaxed text-muted-foreground">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">About Tenthproject</h1>
        <p className="mt-4 text-base text-muted-foreground">
          We are not “just content” or “just courses.” We are building a real venue for opportunity—where founders,
          investors, and operators move from signal to diligence with structure.
        </p>
      </div>
      <p>
        <span className="font-semibold text-foreground">Mission.</span> Connect great ideas and investment, then help
        teams ship with AI workflow advisory—fewer hand-wavy decks, more executable systems.
      </p>
      <section className="space-y-3 rounded-xl border border-border/80 bg-card p-6 shadow-sm">
        <h2 className="text-lg font-semibold tracking-tight text-primary">朱 Sir</h2>
        <p>
          Lead technical mentor—AI, engineering, product craft, and workflow automation. Focused on turning complexity
          into something your team can operate day to day.
        </p>
      </section>
      <section className="space-y-3 rounded-xl border border-border/80 bg-card p-6 shadow-sm">
        <h2 className="text-lg font-semibold tracking-tight text-secondary">Chris Lau</h2>
        <p>
          Founder and commercial lead—product strategy, community, roadshow orchestration, BD, and deal-flow wiring
          across platform, partners, and revenue.
        </p>
      </section>
    </div>
  );
}
