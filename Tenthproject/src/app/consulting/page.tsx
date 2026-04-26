import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CalendarClock,
  Clock,
  TrendingDown,
  Sparkles,
  Target,
  Users,
  Wrench,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const metadata = { title: "AI 顧問｜流程自動化與 Agent 落地" };

const services: {
  title: string;
  description: string;
  icon: typeof Target;
  gridClass: string;
}[] = [
  {
    title: "AI 策略諮詢",
    description: "評估您的業務現狀，量身打造高回報的 AI 導入藍圖，避免盲目投資。",
    icon: Target,
    gridClass: "md:col-start-1 md:row-start-1 md:col-span-2 md:row-span-2",
  },
  {
    title: "流程盤點",
    description: "深入解構團隊日常作業，精準定位最耗時、最容易出錯且適合自動化的工作節點。",
    icon: Workflow,
    gridClass: "md:col-start-3 md:row-start-1",
  },
  {
    title: "自動化設計",
    description: "無縫串接您現有的 SaaS 工具（如 Zapier、Make），打造讓數據自動流轉的隱形工作流。",
    icon: Sparkles,
    gridClass: "md:col-start-4 md:row-start-1",
  },
  {
    title: "AI Agent 落地",
    description: "開發專屬的客製化 AI 助理，24/7 不間斷處理客服、資料分析或繁瑣文書作業。",
    icon: Bot,
    gridClass: "md:col-start-3 md:row-start-2",
  },
  {
    title: "內部工具開發",
    description: "針對特殊業務場景，利用低代碼／無代碼技術，快速搭建團隊專屬的提效工具。",
    icon: Wrench,
    gridClass: "md:col-start-4 md:row-start-2",
  },
  {
    title: "團隊工作坊／培訓",
    description: "拒絕「工具買了沒人用」。我們提供實戰培訓，提升團隊 AI 素養，讓工具真正融入日常。",
    icon: Users,
    gridClass: "md:col-start-1 md:row-start-3 md:col-span-2",
  },
  {
    title: "月度顧問合約",
    description: "成為您的外部 CTO 與 AI 團隊。提供持續的系統優化、技術支援與最新 AI 應用升級。",
    icon: CalendarClock,
    gridClass: "md:col-start-3 md:row-start-3 md:col-span-2",
  },
];

const painPoints = [
  {
    icon: Clock,
    title: "被重複手動工作淹沒？",
    body: "每日抄寫、對帳、回覆同類問題，吃掉你與團隊本可用於成長的時間。",
  },
  {
    icon: TrendingDown,
    title: "成長瓶頸侵蝕利潤？",
    body: "人效停滯、錯誤率上升或交接成本變高，代表流程已跟不上業務節奏。",
  },
  {
    icon: Bot,
    title: "知道 AI 很強，卻不知從哪開始？",
    body: "工具很多、新聞很快，但缺一份貼近你業務的落地路線圖與陪伴執行。",
  },
];

const howWeWork = [
  {
    step: "1",
    title: "盤點 Discover",
    body: "與你並肩梳理現有流程與資料流，找出最值得自動化的高頻節點。",
  },
  {
    step: "2",
    title: "設計 Design",
    body: "原型驗證 AI／自動化方案，對齊風險、合規與團隊使用習慣後再擴展。",
  },
  {
    step: "3",
    title: "落地與賦能 Deploy & Train",
    body: "上線工具與 agent，並培訓團隊日常操作，確保成果留在組織內持續演化。",
  },
];

export default function ConsultingPage() {
  return (
    <div className="min-w-0 space-y-0">
      {/* A. Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-[#F8F9FA] via-card to-[#EFFFF4] px-4 py-14 shadow-soft sm:px-10 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-70 bg-[radial-gradient(ellipse_80%_50%_at_70%_-10%,hsl(var(--primary)/0.12),transparent)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-2xl lg:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">AI 顧問</p>
          <h1 className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
            讓 AI 成為您的超級員工：企業級 AI Agent 與自動化顧問
          </h1>
          <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            我們不只談論 AI 趨勢。我們為創辦人與團隊量身打造專屬 AI 助理、串接自動化工作流，真正為您省下每週數十小時的營運成本。
          </p>
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button asChild size="lg" className="min-h-12 px-8 text-base shadow-md">
              <Link href="/consulting/book">預約通話</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="min-h-12 border-primary/30 bg-transparent px-8 text-base text-foreground hover:bg-primary/5">
              <Link href="/contact">提交查詢</Link>
            </Button>
          </div>
          <p className="mt-8 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            受香港與亞太區創辦人與成長型團隊信賴（含 beta 合作與工作坊學員）— 以結構化交付取代空泛簡報。
          </p>
        </div>
      </section>

      {/* B. Pain points — full-bleed band */}
      <section className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] mt-16 w-screen border-y border-border/60 bg-[hsl(210_20%_98%)] px-4 py-14 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">為什麼需要我們</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-muted-foreground sm:text-base">
            成長期團隊最常遇到的三類痛點——我們用盤點、設計與落地，把它們變成可衡量的節省與產能。
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {painPoints.map((p) => (
              <Card key={p.title} className="border-border/80 bg-card shadow-soft">
                <CardContent className="space-y-3 p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/12 text-primary">
                    <p.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* C. Services bento */}
      <section className="mx-auto mt-16 max-w-6xl space-y-4 px-0 sm:space-y-6">
        <div className="text-center lg:text-left">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">我們如何幫你解決</h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            七種切入方式可獨立或組合；每一項都以「可上線、可量測」為交付標準。
          </p>
        </div>
        <div className="grid auto-rows-fr gap-4 md:grid-cols-4 md:grid-rows-3">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Card
                key={s.title}
                className={cn(
                  "border-border/80 bg-card shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow",
                  s.gridClass
                )}
              >
                <CardContent className="flex h-full flex-col p-5 sm:p-6">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/12 text-primary">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </div>
                  <h3 className="text-base font-semibold text-foreground sm:text-lg">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <p className="text-center text-sm text-muted-foreground lg:text-left">
          實際範圍與報價於探索通話後以書面提案確認。
        </p>
      </section>

      {/* D. How we work */}
      <section className="mx-auto mt-20 max-w-6xl rounded-2xl border border-border/80 bg-card px-4 py-12 shadow-soft sm:px-10 sm:py-14">
        <h2 className="text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">合作方式</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-sm text-muted-foreground">
          付款之後會發生什麼——我們用清楚的三段式方法，降低不確定性。
        </p>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {howWeWork.map((step) => (
            <li key={step.title} className="flex flex-col items-center text-center md:items-start md:text-left">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-lg font-bold text-primary-foreground shadow-md ring-4 ring-primary/15">
                {step.step}
              </span>
              <p className="mt-4 text-base font-semibold text-foreground">{step.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* E. Consultants */}
      <section className="mx-auto mt-20 max-w-6xl space-y-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">顧問團隊</h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">人們向人買顧問服務——認識將與你並肩的兩位主責顧問。</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-border/80 shadow-soft transition-shadow hover:shadow-glow">
            <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/12 text-lg font-bold text-primary">
                朱
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">AI Implementation Lead</p>
                <h3 className="mt-1 text-xl font-bold text-foreground">朱 Sir</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  專注 AI、系統架構與流程自動化，把複雜度轉成團隊每天都能執行的節奏與工具鏈。
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/80 shadow-soft transition-shadow hover:shadow-glow">
            <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/12 text-lg font-bold text-primary">
                C
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">Program & GTM Lead</p>
                <h3 className="mt-1 text-xl font-bold text-foreground">Chris Lau</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  產品策略、社群與路演編排，把技術成果包裝成可變現的商業節奏與合作網絡。
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* F. Final CTA */}
      <section className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] mt-20 mb-4 w-screen bg-gradient-to-r from-primary/12 via-primary/8 to-primary/12 px-4 py-14 sm:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            準備好把瑣事自動化、讓業務加速成長？
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            預約一次免費探索通話，帶著你的流程與痛點來；我們會誠實評估是否適合進入下一階段合作。
          </p>
          <Button asChild size="lg" className="mt-8 min-h-12 px-10 text-base shadow-md">
            <Link href="/consulting/book" className="inline-flex items-center gap-2">
              預約免費探索通話
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
