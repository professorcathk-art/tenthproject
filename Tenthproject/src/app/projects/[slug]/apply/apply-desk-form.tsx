"use client";

import { useState } from "react";
import Link from "next/link";
import { applyToDeskAction } from "@/app/actions/desk";
import { PHONE_COUNTRY_OPTIONS } from "@/lib/field-options";
import { combineE164 } from "@/lib/phone";
import { ReqMark } from "@/components/required-mark";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

type RoleOpt = { id: string; title: string };

function validateApplyBeforeSubmit(fd: FormData): { ok: true } | { ok: false; message: string; tab: string } {
  const selectedRole = String(fd.get("selected_role") ?? "").trim();
  const founderMessage = String(fd.get("founder_message") ?? "").trim();
  const statement = String(fd.get("statement") ?? "").trim();
  const applicantCc = String(fd.get("applicant_whatsapp_cc") ?? "").trim();
  const applicantLocal = String(fd.get("applicant_whatsapp_local") ?? "").trim();
  const background = String(fd.get("background") ?? "").trim();
  const whyJoin = String(fd.get("why_join") ?? "").trim();
  const valueBring = String(fd.get("value_bring") ?? "").trim();
  const portfolioUrl = String(fd.get("portfolio_url") ?? "").trim();
  const availability = String(fd.get("availability") ?? "").trim();

  if (!selectedRole) return { ok: false, message: "請選擇申請角色。", tab: "1" };
  if (!founderMessage || founderMessage.length < 10) {
    return { ok: false, message: "請填寫給創辦人的留言（至少 10 字）。", tab: "1" };
  }
  if (!statement || statement.length < 10) {
    return { ok: false, message: "請填寫自我介紹與動機（至少 10 字）。", tab: "1" };
  }

  if (!combineE164(applicantCc, applicantLocal)) {
    return { ok: false, message: "請填寫有效的聯絡 WhatsApp。", tab: "2" };
  }
  if (!background || !whyJoin) {
    return { ok: false, message: "請完整填寫背景與加入動機。", tab: "2" };
  }

  if (!valueBring || !availability) {
    return { ok: false, message: "請填寫可貢獻價值與可配合時間。", tab: "3" };
  }
  if (!portfolioUrl) {
    return { ok: false, message: "請填寫作品、LinkedIn 或網站連結（若無可填「無」）。", tab: "3" };
  }
  return { ok: true };
}

export function ApplyDeskForm({
  deskName,
  deskId,
  slug,
  roles,
  initialError,
}: {
  deskName: string;
  deskId: string;
  slug: string;
  roles: RoleOpt[];
  initialError?: string;
}) {
  const [tab, setTab] = useState("1");
  const [clientError, setClientError] = useState("");

  return (
    <div className="mx-auto min-w-0 max-w-xl space-y-6">
      <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.06] via-card to-card px-4 py-6 shadow-soft sm:px-6">
        <h1 className="text-balance break-words text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          加入團隊：{deskName}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          歡迎申請。以下分三步填寫；標示 <ReqMark /> 為必填。資料將送交創辦人審閱，請勿提交與項目無關的內容。
        </p>
      </div>
      {initialError ? (
        <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">{initialError}</p>
      ) : null}
      {clientError ? (
        <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">{clientError}</p>
      ) : null}
      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle>申請表</CardTitle>
          <CardDescription>認真填寫能提高獲邀機會；創辦人會依此決定是否進一步對談。</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            action={applyToDeskAction}
            onSubmit={(e) => {
              const form = e.currentTarget;
              const v = validateApplyBeforeSubmit(new FormData(form));
              if (!v.ok) {
                e.preventDefault();
                setClientError(v.message);
                setTab(v.tab);
              } else {
                setClientError("");
              }
            }}
          >
            <input type="hidden" name="desk_id" value={deskId} />
            <input type="hidden" name="return_slug" value={slug} />

            <Tabs value={tab} onValueChange={(v) => { setTab(v); setClientError(""); }} className="w-full">
              <TabsList className="w-full sm:w-auto">
                <TabsTrigger value="1">1 意向與介紹</TabsTrigger>
                <TabsTrigger value="2">2 聯絡與背景</TabsTrigger>
                <TabsTrigger value="3">3 貢獻與時間</TabsTrigger>
              </TabsList>

              <TabsContent value="1" forceMount className="space-y-4 data-[state=inactive]:hidden">
                <div className="space-y-2">
                  <Label htmlFor="selected_role">
                    申請角色 <ReqMark />
                  </Label>
                  <select
                    id="selected_role"
                    name="selected_role"
                    className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
                    defaultValue=""
                    aria-required
                  >
                    <option value="" disabled>
                      請選擇
                    </option>
                    {roles.map((r) => (
                      <option key={r.id} value={r.title}>
                        {r.title}
                      </option>
                    ))}
                    {roles.length === 0 ? <option value="成員（綜合）">成員（綜合）</option> : null}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="founder_message">
                    給創辦人的留言 <ReqMark />
                  </Label>
                  <Textarea
                    id="founder_message"
                    name="founder_message"
                    minLength={10}
                    rows={3}
                    placeholder="例：為何對此項目有興趣、可投入的時間與期望的合作方式…"
                    aria-required
                  />
                  <p className="text-xs text-muted-foreground">至少 10 字，讓創辦人快速理解你的動機。</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="statement">
                    自我介紹與動機 <ReqMark />
                  </Label>
                  <Textarea
                    id="statement"
                    name="statement"
                    minLength={10}
                    rows={4}
                    placeholder="簡述你的經驗、技能，以及為何適合此角色…"
                    aria-required
                  />
                </div>
                <Button type="button" className="w-full sm:w-auto" onClick={() => setTab("2")}>
                  下一步
                </Button>
              </TabsContent>

              <TabsContent value="2" forceMount className="space-y-4 data-[state=inactive]:hidden">
                <div className="space-y-3 rounded-xl border border-border/80 bg-muted/25 p-4">
                  <Label>
                    聯絡 WhatsApp <ReqMark />
                  </Label>
                  <p className="text-xs text-muted-foreground">供創辦人或平台於必要時聯絡；請填寫有效號碼。</p>
                  <div className="grid gap-3 sm:grid-cols-5">
                    <div className="sm:col-span-2">
                      <select
                        name="applicant_whatsapp_cc"
                        className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
                        defaultValue="+852"
                        aria-required
                      >
                        {PHONE_COUNTRY_OPTIONS.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-3">
                      <Input
                        name="applicant_whatsapp_local"
                        placeholder="手機號碼（勿含國碼）"
                        inputMode="tel"
                        aria-required
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="background">
                    背景／相關經驗 <ReqMark />
                  </Label>
                  <Textarea id="background" name="background" rows={3} placeholder="學歷、工作、相關專案或志業經驗…" aria-required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="why_join">
                    為何想加入此項目 <ReqMark />
                  </Label>
                  <Textarea id="why_join" name="why_join" rows={3} placeholder="與你職涯目標或價值觀的連結…" aria-required />
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button type="button" variant="outline" onClick={() => setTab("1")}>
                    上一步
                  </Button>
                  <Button type="button" onClick={() => setTab("3")}>
                    下一步
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="3" forceMount className="space-y-4 data-[state=inactive]:hidden">
                <div className="space-y-2">
                  <Label htmlFor="value_bring">
                    可帶來的價值 <ReqMark />
                  </Label>
                  <Textarea id="value_bring" name="value_bring" rows={3} placeholder="技能、人脈、資源或每週可投入時間等…" aria-required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="portfolio_url">
                    作品／LinkedIn／網站 <ReqMark />
                  </Label>
                  <Input id="portfolio_url" name="portfolio_url" placeholder="https://… 或填「無」" aria-required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="availability">
                    可配合時間／時區 <ReqMark />
                  </Label>
                  <Input id="availability" name="availability" placeholder="例：週末晚上、香港時間平日上午" aria-required />
                </div>
                <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:flex-wrap">
                  <Button type="button" variant="outline" onClick={() => setTab("2")}>
                    上一步
                  </Button>
                  <Button type="submit" className="min-h-11 w-full shadow-soft sm:w-auto">
                    送出申請
                  </Button>
                  <Button variant="secondary" type="button" className="min-h-11 w-full sm:w-auto" asChild>
                    <Link href={`/projects/${slug}`}>返回項目</Link>
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
