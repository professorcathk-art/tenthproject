import Link from "next/link";
import { Bot, FolderKanban, GraduationCap, ShieldCheck, Sparkles, Users2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const processSteps = [
  { title: "發佈願景", body: "上載項目或路演，說明你正在尋找的人才與合作方式。" },
  { title: "精準申請", body: "合適人選按角色提交申請，資料結構化，方便你快速篩選。" },
  { title: "審批與短名單", body: "你掌握節奏：批准、保留或婉拒，建立可信的共事名單。" },
  { title: "安全協作", body: "獲邀成員進入資料室，在權限內分享敏感材料與下一步。" },
];

export default function HomePage() {
  return (
    <div className="space-y-20 sm:space-y-24">
      <section className="relative overflow-hidden rounded-2xl border border-border/80 bg-card px-4 py-12 shadow-soft sm:px-10 sm:py-16 md:px-12 md:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_-5%,hsl(var(--primary)/0.12),transparent)]"
          aria-hidden
        />
        <div className="relative text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Tenthproject</p>
          <h1 className="mx-auto mt-4 max-w-4xl text-balance font-bold tracking-tight text-foreground">
            <span className="block text-2xl leading-snug sm:text-4xl sm:leading-tight">
              Connect. Accelerate. Realize.
            </span>
            <span className="mt-3 block text-xl font-bold text-primary sm:text-3xl">在 Tenthproject 組建你的夢想團隊</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            連結對的人、結構化路徑與可落地的 AI 支援——從曝光到深度協作，每一步都為創辦人與認真做事的團隊而設計。
          </p>
          <ul className="mx-auto mt-8 max-w-2xl space-y-2.5 text-left text-sm leading-relaxed text-muted-foreground sm:text-center sm:text-base">
            <li>尋找創業夥伴、共同創辦人與核心團隊</li>
            <li>申請加入潛力項目，以清晰資料展現你的價值</li>
            <li>在資料室內安全交流，保護敏感資訊與節奏</li>
          </ul>
          <div className="mx-auto mt-10 flex w-full max-w-xl flex-col gap-2.5 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
            <Button asChild size="lg" className="min-h-11 w-full shadow-soft sm:w-auto">
              <Link href="/projects/new">發佈您的項目與願景</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="min-h-11 w-full border-primary/35 bg-background text-primary hover:bg-primary/5 sm:w-auto"
            >
              <Link href="/projects">瀏覽項目</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="min-h-11 w-full sm:w-auto">
              <Link href="/activities">報名 Webinar</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="min-h-11 w-full text-muted-foreground sm:w-auto">
              <Link href="/consulting/book">預約顧問</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="min-h-11 w-full text-muted-foreground sm:w-auto">
              <Link href="/investors">投資者網絡</Link>
            </Button>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">三大成功途徑</h2>
        <p className="mx-auto mt-3 max-w-2xl text-pretty text-center text-base leading-relaxed text-muted-foreground">
          我們如何賦能你：從曝光、篩選到交付，每一條路徑都可獨立起步，也可互相加乘。
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Card className="border-border/80 bg-card shadow-soft transition-shadow duration-300 hover:-translate-y-0.5 hover:shadow-glow">
            <CardContent className="space-y-4 p-6 sm:p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <FolderKanban className="h-6 w-6" strokeWidth={1.75} aria-hidden />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">項目與路演</h3>
                <p className="mt-1 text-sm font-medium text-primary/90">尋找合夥人與核心團隊</p>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                <li>以結構化列表吸引對的人主動對談</li>
                <li>審批申請、建立短名單，節省來回試探時間</li>
                <li>資料室內安全分享路演與盡職材料</li>
              </ul>
              <Link href="/projects" className="inline-block text-sm font-semibold text-primary hover:underline">
                深入了解 →
              </Link>
            </CardContent>
          </Card>
          <Card className="border-border/80 bg-card shadow-soft transition-shadow duration-300 hover:-translate-y-0.5 hover:shadow-glow">
            <CardContent className="space-y-4 p-6 sm:p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <Bot className="h-6 w-6" strokeWidth={1.75} aria-hidden />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">AI 流程顧問</h3>
                <p className="mt-1 text-sm font-medium text-primary/90">把自動化帶進日常營運</p>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                <li>流程盤點與瓶頸拆解，對齊商業目標</li>
                <li>工具、agent 與內部工具落地，省時加槓桿</li>
                <li>從工作坊到持續迭代，陪伴團隊演進</li>
              </ul>
              <Link href="/consulting" className="inline-block text-sm font-semibold text-primary hover:underline">
                深入了解 →
              </Link>
            </CardContent>
          </Card>
          <Card className="border-border/80 bg-card shadow-soft transition-shadow duration-300 hover:-translate-y-0.5 hover:shadow-glow">
            <CardContent className="space-y-4 p-6 sm:p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <GraduationCap className="h-6 w-6" strokeWidth={1.75} aria-hidden />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Webinar 與課程</h3>
                <p className="mt-1 text-sm font-medium text-primary/90">先建立信任，再談深度學習</p>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                <li>免費活動降低試錯成本、凝聚合適受眾</li>
                <li>付費課程以 Stripe 解鎖，節奏與品質可控</li>
                <li>連結只發給對的人，維持學習體驗</li>
              </ul>
              <Link href="/activities" className="inline-block text-sm font-semibold text-primary hover:underline">
                深入了解 →
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="rounded-2xl border border-border/80 bg-gradient-to-b from-card to-muted/30 px-4 py-10 shadow-soft sm:px-10 sm:py-14">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary">
            <Sparkles className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </div>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">您的成功旅程</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">與我們合作的過程——清晰、可預期，而且以人為本。</p>
        </div>
        <div className="mx-auto mt-12 max-w-5xl">
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s, i) => (
              <li key={s.title} className="flex flex-col items-center text-center">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-md ring-4 ring-primary/15">
                  {i + 1}
                </span>
                <p className="mt-4 text-sm font-semibold text-foreground">{s.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-primary/15 bg-primary/[0.06] px-5 py-8 sm:px-10 sm:py-10">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <ShieldCheck className="h-6 w-6" strokeWidth={1.75} aria-hidden />
          </div>
          <div className="min-w-0">
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">為信任而設計</h2>
            <p className="mt-2 max-w-3xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              在「需要被看見」與「需要被保護」之間，我們用申請、審批與資料室權限築起結構——服務創辦人、投資人與營運者，讓每一步都可稽核、可撤回。
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Beta：首批路演與 cohort 招募進行中；案例與數字以 early access 形式更新，拒絕誇大宣傳。
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-12 border-t border-border/70 pt-16 md:grid-cols-2">
        <div className="flex gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
            <Users2 className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </div>
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-foreground">朱 Sir</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              首席技術導師—AI、系統、產品思維與流程自動化。把複雜技術整理成團隊能每日執行的務實手冊。
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
            <Sparkles className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </div>
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-foreground">Chris Lau</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              創辦人與商業負責人—產品策略、社群、路演編排、商務拓展與交易流編排，串連平台、夥伴與營收。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
