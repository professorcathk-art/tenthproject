import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="space-y-24">
      <section className="relative overflow-hidden rounded-2xl border border-border/80 bg-card px-6 py-16 shadow-soft sm:px-12 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,hsl(var(--primary)/0.14),transparent)]"
          aria-hidden
        />
        <div className="relative text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Tenthproject</p>
          <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.08]">
            Ideas, capital,
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> execution</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl">
            A founder-first platform for roadshows, shortlists, and secure diligence—plus hands-on AI workflow
            advisory and a learning lane for serious operators.
          </p>
          <ul className="mx-auto mt-8 max-w-2xl space-y-2 text-left text-sm text-muted-foreground sm:text-center sm:text-base">
            <li>發佈項目與路演 · 精準邀請合適人選</li>
            <li>審批申請 · 在資料室內安全分享敏感材料</li>
            <li>預約 AI 流程顧問 · Webinar 與課程路徑</li>
          </ul>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="shadow-sm">
              <Link href="/projects/new">List a project</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-border/80 bg-background/60 backdrop-blur">
              <Link href="/projects">Browse projects</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="shadow-sm">
              <Link href="/events">Join a webinar</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="text-muted-foreground">
              <Link href="/consulting/book">Book advisory</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="text-muted-foreground">
              <Link href="/investors">Investor network</Link>
            </Button>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Three pillars</h2>
        <p className="mx-auto mt-3 max-w-2xl text-pretty text-center text-muted-foreground">
          不是單一課程站，而是一套可擴展的機遇與服務棧—從曝光到成交，全程有結構。
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Card className="border-border/80 shadow-sm transition-shadow hover:shadow-soft">
            <CardHeader>
              <CardTitle>Projects & roadshows</CardTitle>
              <CardDescription>Discovery, applications, data room</CardDescription>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              Publish roles, review applicants, admit or decline, then collaborate in a permissioned data room—built
              for real deals, not group-chat noise.
            </CardContent>
          </Card>
          <Card className="border-border/80 shadow-sm transition-shadow hover:shadow-soft">
            <CardHeader>
              <CardTitle>AI workflow advisory</CardTitle>
              <CardDescription>Automation that ships</CardDescription>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              朱 Sir 與 Chris：流程盤點、工具與 agent 落地，幫團隊省時間、加槓桿—從 workshop 到持續迭代。
            </CardContent>
          </Card>
          <Card className="border-border/80 shadow-sm transition-shadow hover:shadow-soft">
            <CardHeader>
              <CardTitle>Webinars & courses</CardTitle>
              <CardDescription>Trust, then checkout</CardDescription>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              免費活動建立信任；課程以 Stripe 收款與解鎖，連結只發給合適對象，保持節奏與品質。
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="rounded-2xl border border-border/80 bg-gradient-to-br from-muted/60 via-background to-accent/30 p-8 sm:p-12">
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">How it works</h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Founder publishes a project or roadshow",
            "Applicants submit for open roles",
            "Founder reviews, shortlists, admits or declines",
            "Admitted members enter the data room",
          ].map((t, i) => (
            <li key={t} className="flex gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-sm">
                {i + 1}
              </span>
              <span className="text-sm leading-relaxed text-foreground">{t}</span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Built for trust</h2>
        <p className="mt-4 max-w-3xl text-pretty leading-relaxed text-muted-foreground">
          We serve founders, investors, operators, and institutions that need a serious layer between public marketing
          and confidential execution—applications, approvals, and data-room access by design.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Beta：首批路演與 cohort 招募中；數字與案例以 early access 形式更新，拒絕誇大宣傳。
        </p>
      </section>

      <section className="grid gap-12 border-t border-border/60 pt-16 md:grid-cols-2">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-primary">朱 Sir</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Lead technical mentor—AI, systems, product thinking, and workflow automation. Turns complex stacks into
            pragmatic playbooks your team can run.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-secondary">Chris Lau</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Founder and commercial lead—product strategy, community, roadshow orchestration, BD, and deal-flow
            wiring between platform, partners, and revenue.
          </p>
        </div>
      </section>
    </div>
  );
}
