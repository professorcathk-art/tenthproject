"use client";

import Link from "next/link";
import { useCallback, useState, useTransition } from "react";
import { Check, MessageCircle, Sparkles, Users } from "lucide-react";
import { registerWebinar21DayAction } from "@/app/actions/webinar-21day";
import { PHONE_COUNTRY_OPTIONS } from "@/lib/field-options";
import type { WebinarTimeslotRow } from "@/lib/data/webinar-timeslots";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useReveal } from "@/components/activities/use-reveal";

const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/KsiaNp7V7RZ1ao00BvuBEm";

/** 更新學員評價：改此陣列即可 */
const PLACEHOLDER_TESTIMONIALS = [
  {
    name: "學員 A",
    quote: "參加完之後我終於明白 Vibe Coding 係點一回事，仲即刻開始做自己第一個工具站。",
    initial: "A",
  },
  {
    name: "學員 B",
    quote: "兩位講者好落地，無空泛理論；當晚我就用 Cursor 開咗個 repo。",
    initial: "B",
  },
  {
    name: "學員 C",
    quote: "原本擔心冇 coding 底做唔到，點知步驟拆到好細，信心大咗好多。",
    initial: "C",
  },
];

function Section({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out motion-reduce:transition-none",
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}

function scrollToRegister() {
  document.getElementById("register-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function fireCompleteRegistration() {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", "CompleteRegistration");
  }
}

export function ActivitiesLanding({ timeslots }: { timeslots: WebinarTimeslotRow[] }) {
  const [pending, startTransition] = useTransition();
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState(false);

  const onSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setFormError("");
      const form = e.currentTarget;
      const fd = new FormData(form);
      startTransition(async () => {
        const r = await registerWebinar21DayAction(fd);
        if (!r.ok) {
          setFormError(r.error);
          return;
        }
        setSuccess(true);
        fireCompleteRegistration();
        form.reset();
      });
    },
    []
  );

  return (
    <div className="relative overflow-hidden rounded-2xl border border-amber-500/15 bg-[#07080c] text-zinc-100 shadow-[0_0_80px_rgba(212,168,83,0.06)]">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-20%,rgba(212,168,83,0.14),transparent)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_40%,rgba(34,211,238,0.06),transparent)]" aria-hidden />

      {/* HERO */}
      <section className="relative px-4 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16">
        <Section>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.28em] text-amber-400/90">
            免費 Zoom 分享會 · 約 1.5 小時
          </p>
          <h1 className="mx-auto mt-5 max-w-4xl text-center text-balance text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            「一個人 + AI，也能打造月入 $10K 美元的產品」
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-center text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
            不需要技術背景。不需要大團隊。你只需要知道這套方法。
          </p>
          <p className="mx-auto mt-4 text-center text-sm font-medium text-cyan-300/90">
            每月一場 · 不設回放 · 限額參加
          </p>
          <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-relaxed text-zinc-500">
            《21天造出AI工具站分享會》— Chris Lau × 朱Sir。全程出席可獲《Vibe Coding 入門手冊》電子書。
          </p>
          <div className="mt-10 flex justify-center">
            <Button
              type="button"
              size="lg"
              onClick={scrollToRegister}
              className="min-h-12 bg-gradient-to-r from-amber-500 to-amber-600 px-10 text-base font-semibold text-zinc-950 shadow-lg shadow-amber-500/25 hover:from-amber-400 hover:to-amber-500"
            >
              立即免費登記
            </Button>
          </div>
        </Section>
      </section>

      {/* PAIN */}
      <section className="border-y border-white/5 bg-black/30 px-4 py-14 sm:px-8">
        <Section>
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">你是否有以下煩惱？</h2>
          <ul className="mx-auto mt-10 grid max-w-3xl gap-4 sm:gap-5">
            {[
              "想創業但不懂 coding，不知從何入手",
              "聽過 Vibe Coding 但唔知實際能做到幾誇張",
              "想建立被動收入但試過幾次都失敗",
              "擔心 AI 浪潮，唔知點樣把握機會",
            ].map((t) => (
              <li
                key={t}
                className="flex gap-3 rounded-xl border border-amber-500/10 bg-zinc-900/50 px-4 py-3 text-sm leading-relaxed text-zinc-300 sm:text-base"
              >
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" strokeWidth={2.5} aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </Section>
      </section>

      {/* LEARN */}
      <section className="px-4 py-14 sm:px-8 sm:py-16">
        <Section>
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">今次分享會，你將會得到：</h2>
          <div className="mx-auto mt-10 grid max-w-3xl gap-3">
            {[
              "無需程式背景的 Vibe Coding 實作方法",
              "從 0 建立海外 AI 工具站的完整步驟",
              "真實案例拆解：月入 $10K+ 美元個人開發者係點做到的",
              "SaaS 商業模式解析（Chris + 朱Sir 聯合分享）",
              "現場 Q&A — 直接向前阿里技術專家提問",
              "限定禮物：《Vibe Coding 入門手冊》ebook（全程出席專屬）",
            ].map((t, i) => (
              <div
                key={t}
                className="flex items-start gap-3 rounded-xl border border-white/5 bg-zinc-900/40 px-4 py-3.5"
              >
                <span className="mt-0.5 text-lg" aria-hidden>
                  {i === 5 ? "🎁" : "✅"}
                </span>
                <span className="text-sm leading-relaxed text-zinc-300 sm:text-base">{t}</span>
              </div>
            ))}
          </div>
        </Section>
      </section>

      {/* CASES */}
      <section className="border-t border-white/5 bg-black/25 px-4 py-14 sm:px-8">
        <Section>
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">真實案例 · 普通人也做到</h2>
          <div className="mx-auto mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: MessageCircle,
                title: "StealthWriter",
                body: "AI 文案改寫工具，月收 6 位數美元",
              },
              {
                icon: Sparkles,
                title: "ImagePrompt.org",
                body: "AI 圖像提示生成器，日活過萬",
              },
              {
                icon: Users,
                title: "多位個人開發者",
                body: "以簡單工具站達成月入 $10K+ 美元穩定收入",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-cyan-500/10 bg-gradient-to-b from-zinc-900/80 to-zinc-950/80 p-6 shadow-lg shadow-black/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                  <c.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{c.body}</p>
              </div>
            ))}
          </div>
        </Section>
      </section>

      {/* SPEAKERS */}
      <section className="px-4 py-14 sm:px-8 sm:py-16">
        <Section>
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">主講嘉賓</h2>
          <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-amber-500/20 bg-zinc-900/60 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-400/90">Chris Lau</p>
              <h3 className="mt-2 text-xl font-bold text-white">前投行聯席董事 · AI 創業實戰派</h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-400">
                <li>前投行背景；Tenth Project 創辦人</li>
                <li>親身經歷：由金融業出走，用 AI 工具站打造第二條收入路</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-cyan-500/15 bg-zinc-900/60 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300/90">朱Sir</p>
              <h3 className="mt-2 text-xl font-bold text-white">前阿里巴巴技術專家 · 編程教育專家</h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-400">
                <li>前阿里巴巴集團技術專家（2011–2015）</li>
                <li>10 年一線程序員經驗 · 7 年編程教育專家（現任）</li>
                <li>騰訊 mini 鵝營地導師 · 青少年編程夏令營主講</li>
                <li>極少公開分享個人 AI Coding 心得，今次難得出席</li>
              </ul>
            </div>
          </div>
        </Section>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-t border-white/5 bg-black/30 px-4 py-14 sm:px-8">
        <Section>
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">學員怎麼說</h2>
          <div className="mx-auto mt-10 grid gap-5 md:grid-cols-3">
            {PLACEHOLDER_TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-2xl border border-white/5 bg-zinc-900/50 p-5">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-500/30 to-zinc-800 text-sm font-bold text-amber-200"
                    aria-hidden
                  >
                    {t.initial}
                  </div>
                  <p className="font-semibold text-white">{t.name}</p>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">&ldquo;{t.quote}&rdquo;</p>
              </div>
            ))}
          </div>
        </Section>
      </section>

      {/* URGENCY */}
      <section className="px-4 py-14 sm:px-8">
        <Section>
          <h2 className="text-center text-2xl font-bold text-amber-200 sm:text-3xl">⚠️ 請注意</h2>
          <ul className="mx-auto mt-8 max-w-2xl space-y-3 text-center text-sm leading-relaxed text-zinc-400 sm:text-base">
            <li>本次分享會不設任何回放</li>
            <li>名額有限，先到先得</li>
            <li>全程出席方可獲得限定 ebook 禮物</li>
            <li>朱Sir 分享機會極為稀有，下次可能要等 2 個月</li>
          </ul>
        </Section>
      </section>

      {/* FORM */}
      <section id="register-form" className="scroll-mt-24 border-t border-amber-500/20 bg-gradient-to-b from-amber-500/5 to-transparent px-4 py-16 sm:px-8">
        <Section>
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">立即免費登記，鎖定你的席位 🚀</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm text-zinc-400">選擇你方便的時段，即刻確認出席</p>

          {success ? (
            <div className="mx-auto mt-10 max-w-lg rounded-2xl border border-emerald-500/30 bg-emerald-950/40 p-6 text-center text-sm leading-relaxed text-emerald-100">
              <p className="text-lg font-semibold text-white">🎉 登記成功！</p>
              <p className="mt-3">
                請留意 WhatsApp 通知，我們會在活動前提醒你。記得加入我們的 WhatsApp 社群：
              </p>
              <a
                href={WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block break-all text-amber-300 underline hover:text-amber-200"
              >
                {WHATSAPP_GROUP_URL}
              </a>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="mx-auto mt-10 max-w-lg space-y-5 rounded-2xl border border-white/10 bg-zinc-900/70 p-6 shadow-xl sm:p-8"
            >
              {formError ? (
                <p className="rounded-lg border border-red-500/40 bg-red-950/50 px-3 py-2 text-sm text-red-200">{formError}</p>
              ) : null}

              <div className="space-y-2">
                <Label htmlFor="act-name" className="text-zinc-200">
                  姓名 <span className="text-amber-400">*</span>
                </Label>
                <Input
                  id="act-name"
                  name="name"
                  required
                  className="border-white/10 bg-black/40 text-white placeholder:text-zinc-600"
                  placeholder="您的稱呼"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="act-email" className="text-zinc-200">
                  電郵 <span className="text-amber-400">*</span>
                </Label>
                <Input
                  id="act-email"
                  name="email"
                  type="email"
                  required
                  className="border-white/10 bg-black/40 text-white placeholder:text-zinc-600"
                  placeholder="name@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-200">
                  WhatsApp 號碼 <span className="text-amber-400">*</span>
                </Label>
                <div className="grid gap-3 sm:grid-cols-5">
                  <select
                    name="whatsapp_cc"
                    defaultValue="+852"
                    className="flex h-11 w-full rounded-md border border-white/10 bg-black/40 px-3 text-sm text-white"
                    aria-label="國家或地區碼"
                  >
                    {PHONE_COUNTRY_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <div className="sm:col-span-4">
                    <Input
                      name="whatsapp_local"
                      required
                      inputMode="tel"
                      className="border-white/10 bg-black/40 text-white placeholder:text-zinc-600"
                      placeholder="手機號碼（勿含國碼；其他地區請選「其他」並填 E.164）"
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="act-slot" className="text-zinc-200">
                  選擇時段 <span className="text-amber-400">*</span>
                </Label>
                {timeslots.length === 0 ? (
                  <p className="rounded-lg border border-amber-500/20 bg-amber-950/20 px-3 py-3 text-sm text-amber-100/90">
                    目前暫無開放時段。請稍後再試，或聯絡主辦單位；管理員可於後台新增時段。
                  </p>
                ) : (
                  <select
                    id="act-slot"
                    name="timeslot_id"
                    required
                    className="flex h-11 w-full rounded-md border border-white/10 bg-black/40 px-3 text-sm text-white"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      請選擇
                    </option>
                    {timeslots.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}（尚餘 {Math.max(0, s.capacity - s.spots_taken)} 席）
                      </option>
                    ))}
                  </select>
                )}
              </div>
              <Button
                type="submit"
                disabled={pending || timeslots.length === 0}
                className="min-h-12 w-full bg-gradient-to-r from-amber-500 to-amber-600 text-base font-semibold text-zinc-950 hover:from-amber-400 hover:to-amber-500 disabled:opacity-50"
              >
                {pending ? "提交中…" : "確認登記 · 免費參加 →"}
              </Button>
            </form>
          )}
        </Section>
      </section>

      {/* FOOTER CTA */}
      <section className="border-t border-white/5 px-4 py-12 sm:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-zinc-500">想將方法帶回團隊？同一頁即可登記下一場。</p>
          <Button
            type="button"
            size="lg"
            variant="outline"
            onClick={scrollToRegister}
            className="border-amber-500/40 bg-transparent text-amber-200 hover:bg-amber-500/10 hover:text-amber-100"
          >
            立即登記（免費）
          </Button>
          <Link href="/events" className="text-xs text-zinc-600 underline hover:text-zinc-400">
            其他活動與行事曆（資料庫活動列表）
          </Link>
        </div>
      </section>
    </div>
  );
}
