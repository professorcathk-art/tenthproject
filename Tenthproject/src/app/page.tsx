import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="space-y-24">
      <section className="relative overflow-hidden rounded-2xl border border-border/80 bg-card px-4 py-12 shadow-soft sm:px-10 sm:py-16 md:px-12 md:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,hsl(var(--primary)/0.14),transparent)]"
          aria-hidden
        />
        <div className="relative text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Tenthproject</p>
          <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.08]">
            連結靈感、資本與
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">執行</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl">
            以創辦人為中心：路演與短名單、安全盡職調查，加上可落地的 AI 流程顧問與學習路徑，服務認真做事的團隊。
          </p>
          <ul className="mx-auto mt-8 max-w-2xl space-y-2 text-left text-sm text-muted-foreground sm:text-center sm:text-base">
            <li>發佈項目與路演 · 精準邀請合適人選</li>
            <li>審批申請 · 在資料室內安全分享敏感材料</li>
            <li>預約 AI 流程顧問 · Webinar 與課程路徑</li>
          </ul>
          <div className="mx-auto mt-10 flex w-full max-w-xl flex-col gap-2 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
            <Button asChild size="lg" className="min-h-11 w-full shadow-sm sm:w-auto">
              <Link href="/projects/new">發佈項目</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="min-h-11 w-full border-border/80 bg-background/60 backdrop-blur sm:w-auto">
              <Link href="/projects">瀏覽項目</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="min-h-11 w-full shadow-sm sm:w-auto">
              <Link href="/events">報名 Webinar</Link>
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
        <h2 className="text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">三大支柱</h2>
        <p className="mx-auto mt-3 max-w-2xl text-pretty text-center text-muted-foreground">
          不是單一課程站，而是一套可擴展的機遇與服務棧—從曝光到成交，全程有結構。
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Card className="border-border/80 shadow-sm transition-shadow hover:shadow-soft">
            <CardHeader>
              <CardTitle>項目與路演</CardTitle>
              <CardDescription>發掘、申請、資料室</CardDescription>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              刊登角色、審閱申請、錄取或婉拒，再在權限式資料室協作—為真實交易而設，而非群組聊天噪音。
            </CardContent>
          </Card>
          <Card className="border-border/80 shadow-sm transition-shadow hover:shadow-soft">
            <CardHeader>
              <CardTitle>AI 流程顧問</CardTitle>
              <CardDescription>能上線的自動化</CardDescription>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              朱 Sir 與 Chris：流程盤點、工具與 agent 落地，幫團隊省時間、加槓桿—從工作坊到持續迭代。
            </CardContent>
          </Card>
          <Card className="border-border/80 shadow-sm transition-shadow hover:shadow-soft">
            <CardHeader>
              <CardTitle>Webinar 與課程</CardTitle>
              <CardDescription>先建立信任，再結帳</CardDescription>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              免費活動建立信任；課程以 Stripe 收款與解鎖，連結只發給合適對象，保持節奏與品質。
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="rounded-2xl border border-border/80 bg-gradient-to-br from-muted/60 via-background to-accent/30 p-8 sm:p-12">
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">運作流程</h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "創辦人發佈項目或路演",
            "申請者按開放角色提交申請",
            "創辦人審批、短名單、錄取或拒絕",
            "錄取成員進入資料室協作",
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
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">為信任而設計</h2>
        <p className="mt-4 max-w-3xl text-pretty leading-relaxed text-muted-foreground">
          我們服務需要「公開行銷」與「機密執行」之間多一層結構的創辦人、投資人、營運者與機構—申請、審批與資料室權限，皆為流程的一部分。
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Beta：首批路演與 cohort 招募中；數字與案例以 early access 形式更新，拒絕誇大宣傳。
        </p>
      </section>

      <section className="grid gap-12 border-t border-border/60 pt-16 md:grid-cols-2">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-primary">朱 Sir</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            首席技術導師—AI、系統、產品思維與流程自動化。把複雜技術整理成團隊能每日執行的務實手冊。
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-secondary">Chris Lau</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            創辦人與商業負責人—產品策略、社群、路演編排、商務拓展與交易流編排，串連平台、夥伴與營收。
          </p>
        </div>
      </section>
    </div>
  );
}
