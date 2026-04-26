export const metadata = { title: "關於我們" };

export default function AboutPage() {
  return (
    <div className="mx-auto min-w-0 max-w-3xl space-y-10 text-sm leading-relaxed text-muted-foreground">
      <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.05] via-card to-card px-5 py-8 shadow-soft sm:px-8">
        <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">關於 Tenthproject</h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          我們不是「只做內容」或「只做課程」。我們在建立一個真實的機遇與路演場域—讓創辦人、投資人與營運者在審批、資料室與顧問服務之下，安全地推進合作。
        </p>
      </div>
      <p className="pt-2">
        <span className="font-semibold text-foreground">使命。</span>
        連結靈感與資本，並以 AI 流程顧問協助團隊落地—少一點空泛簡報，多一點可執行的系統。
      </p>
      <section className="space-y-3 rounded-xl border border-border/80 bg-card p-6 shadow-soft">
        <h2 className="text-lg font-semibold tracking-tight text-primary">朱 Sir</h2>
        <p>
          首席技術導師—AI、工程、產品工藝與流程自動化。專注把複雜度轉成團隊每天都能運作的節奏。
        </p>
      </section>
      <section className="space-y-3 rounded-xl border border-border/80 bg-card p-6 shadow-soft">
        <h2 className="text-lg font-semibold tracking-tight text-primary">Chris Lau</h2>
        <p>
          創辦人與商業負責人—產品策略、社群、路演編排、商務拓展與交易流編排，串連平台、夥伴與營收。
        </p>
      </section>
    </div>
  );
}
