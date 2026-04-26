"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { createDeskAction } from "@/app/actions/desk";
import {
  INDUSTRY_OPTIONS,
  LISTING_FORMAT_OPTIONS,
  LISTING_KIND_OPTIONS,
  MEETING_MODE_OPTIONS,
  PHONE_COUNTRY_OPTIONS,
  STAGE_OPTIONS,
  VISIBILITY_OPTIONS,
} from "@/lib/field-options";
import { combineE164 } from "@/lib/phone";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ReqMark } from "@/components/required-mark";

type RoleRow = { title: string; count: number };

function parseRolesClient(raw: string): boolean {
  try {
    const p = JSON.parse(raw || "[]");
    if (!Array.isArray(p) || p.length === 0) return false;
    for (const row of p) {
      if (!row || typeof row !== "object") return false;
      const title = String((row as { title?: string }).title ?? "").trim();
      const count = Number((row as { count?: number }).count);
      if (!title || !Number.isFinite(count) || count < 1 || count > 999) return false;
    }
    return true;
  } catch {
    return false;
  }
}

function validateBeforeSubmit(fd: FormData, roleJson: string): { ok: true } | { ok: false; message: string; tab: string } {
  const title = String(fd.get("title") ?? "").trim();
  const listingFormat = String(fd.get("listing_format") ?? "").trim();
  const pitch = String(fd.get("pitch") ?? "").trim();
  const description = String(fd.get("description") ?? "").trim();
  const stageKey = String(fd.get("stage") ?? "").trim();
  const industryKey = String(fd.get("industry") ?? "").trim();
  const expectations = String(fd.get("expectations") ?? "").trim();
  if (!title || !listingFormat || !pitch || !description || !expectations) {
    return { ok: false, message: "請完成步驟一：標題、招募性質、簡介、完整描述與期望合作。", tab: "1" };
  }
  if (!stageKey || !industryKey) {
    return { ok: false, message: "請於步驟一選擇階段與行業。", tab: "1" };
  }

  if (!parseRolesClient(roleJson)) {
    return { ok: false, message: "請於步驟二至少填寫一組角色名稱與有效人數。", tab: "2" };
  }
  const meetingMode = String(fd.get("meeting_mode") ?? "").trim();
  const deadline = String(fd.get("deadline") ?? "").trim();
  if (!meetingMode || !["online", "hybrid", "physical"].includes(meetingMode)) {
    return { ok: false, message: "請選擇聚會／面談形式。", tab: "2" };
  }
  if (!deadline) {
    return { ok: false, message: "請選擇截止日期。", tab: "2" };
  }

  const founderCc = String(fd.get("founder_whatsapp_cc") ?? "").trim();
  const founderLocal = String(fd.get("founder_whatsapp_local") ?? "").trim();
  const deckUrl = String(fd.get("deck_url") ?? "").trim();
  const visibility = String(fd.get("visibility") ?? "").trim();
  if (!combineE164(founderCc, founderLocal)) {
    return { ok: false, message: "請填寫有效的創辦人 WhatsApp。", tab: "3" };
  }
  if (!deckUrl || !/^https?:\/\/.+/i.test(deckUrl)) {
    return { ok: false, message: "請填寫有效的簡報連結（http(s)://）。", tab: "3" };
  }
  if (!visibility || !["public", "unlisted", "invite_only"].includes(visibility)) {
    return { ok: false, message: "請選擇列表可見度。", tab: "3" };
  }
  return { ok: true };
}

export function CreateDeskForm({ initialError }: { initialError?: string }) {
  const [roles, setRoles] = useState<RoleRow[]>([{ title: "", count: 1 }]);
  const [tab, setTab] = useState("1");
  const [clientError, setClientError] = useState("");

  const roleJson = useMemo(() => {
    const rows = roles
      .map((r) => ({ title: r.title.trim(), count: Number(r.count) }))
      .filter((r) => r.title.length > 0 && Number.isFinite(r.count) && r.count >= 1);
    return JSON.stringify(rows);
  }, [roles]);

  function setRole(i: number, patch: Partial<RoleRow>) {
    setRoles((prev) => prev.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  }

  function addRole() {
    setRoles((prev) => [...prev, { title: "", count: 1 }]);
  }

  function removeRole(i: number) {
    setRoles((prev) => (prev.length <= 1 ? prev : prev.filter((_, j) => j !== i)));
  }

  return (
    <div className="mx-auto min-w-0 max-w-2xl space-y-8">
      {initialError ? (
        <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">{initialError}</p>
      ) : null}
      {clientError ? (
        <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">{clientError}</p>
      ) : null}

      <div>
        <h1 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">分享您的項目願景</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          歡迎使用 Tenthproject。以下分三個步驟填寫；標示 <ReqMark /> 為必填。WhatsApp 僅供平台管理員於必要時聯絡（例如審核），不會公開顯示於項目頁。
        </p>
      </div>

      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle>發佈項目／路演</CardTitle>
          <CardDescription>完成三個步驟後按下「建立項目」；你隨時可返回上一步修改。</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            action={createDeskAction}
            onSubmit={(e) => {
              const form = e.currentTarget;
              const fd = new FormData(form);
              const v = validateBeforeSubmit(fd, roleJson);
              if (!v.ok) {
                e.preventDefault();
                setClientError(v.message);
                setTab(v.tab);
              } else {
                setClientError("");
              }
            }}
          >
            <input type="hidden" name="role_needs_json" value={roleJson} readOnly aria-hidden />

            <Tabs value={tab} onValueChange={(v) => { setTab(v); setClientError(""); }} className="w-full">
              <TabsList className="w-full sm:w-auto">
                <TabsTrigger value="1">1 項目概要</TabsTrigger>
                <TabsTrigger value="2">2 尋找誰</TabsTrigger>
                <TabsTrigger value="3">3 聯絡與可見度</TabsTrigger>
              </TabsList>

              <TabsContent value="1" forceMount className="space-y-6 data-[state=inactive]:hidden">
                <div className="space-y-2">
                  <Label htmlFor="title">
                    項目／路演標題 <ReqMark />
                  </Label>
                  <Input id="title" name="title" placeholder="例：跨境支付 MVP 招募" aria-required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="listing_kind">
                    列表類型 <ReqMark />
                  </Label>
                  <select
                    id="listing_kind"
                    name="listing_kind"
                    className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
                    defaultValue="project"
                    aria-required
                  >
                    {LISTING_KIND_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="listing_format">
                    招募性質 <ReqMark />
                  </Label>
                  <select
                    id="listing_format"
                    name="listing_format"
                    className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
                    defaultValue=""
                    aria-required
                  >
                    <option value="" disabled>
                      請選擇
                    </option>
                    {LISTING_FORMAT_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    說明此列表屬於哪一類機會（與步驟二「聚會／面談形式」不同）。
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pitch">
                    精簡電梯簡報 <ReqMark />
                  </Label>
                  <Input id="pitch" name="pitch" maxLength={150} placeholder="一句話說清價值主張與你正在做的事" aria-required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">
                    完整描述 <ReqMark />
                  </Label>
                  <Textarea id="description" name="description" rows={5} placeholder="背景、進度、需要什麼協助…" aria-required />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="stage">
                      階段 <ReqMark />
                    </Label>
                    <select
                      id="stage"
                      name="stage"
                      className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
                      defaultValue=""
                      aria-required
                    >
                      <option value="" disabled>
                        請選擇
                      </option>
                      {STAGE_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industry">
                      行業 <ReqMark />
                    </Label>
                    <select
                      id="industry"
                      name="industry"
                      className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
                      defaultValue=""
                      aria-required
                    >
                      <option value="" disabled>
                        請選擇
                      </option>
                      {INDUSTRY_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expectations">
                    希望找到的人／合作方式 <ReqMark />
                  </Label>
                  <Textarea id="expectations" name="expectations" rows={3} placeholder="例：技術合夥人每週 10h、熟悉 React…" aria-required />
                </div>

                <Button type="button" className="w-full sm:w-auto" onClick={() => setTab("2")}>
                  下一步：您正在尋找誰
                </Button>
              </TabsContent>

              <TabsContent value="2" forceMount className="space-y-6 data-[state=inactive]:hidden">
                <div className="space-y-3 rounded-xl border border-border/80 bg-muted/25 p-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <Label>
                      您正在尋找誰？ <ReqMark />
                    </Label>
                    <Button type="button" variant="outline" size="sm" className="w-full shrink-0 sm:w-auto" onClick={addRole}>
                      新增一列
                    </Button>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">至少一列；例：「前端工程師」× 1。</p>
                  <ul className="space-y-3">
                    {roles.map((row, i) => (
                      <li
                        key={i}
                        className="flex flex-col gap-2 rounded-lg border border-border/60 bg-card p-3 sm:flex-row sm:flex-wrap sm:items-end sm:border-0 sm:bg-transparent sm:p-0"
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <span className="text-xs text-muted-foreground">角色名稱</span>
                          <Input
                            value={row.title}
                            onChange={(e) => setRole(i, { title: e.target.value })}
                            placeholder="例：全端工程師"
                            aria-label={`角色 ${i + 1} 名稱`}
                          />
                        </div>
                        <div className="w-full space-y-1 sm:w-24">
                          <span className="text-xs text-muted-foreground">人數</span>
                          <Input
                            type="number"
                            min={1}
                            max={999}
                            value={row.count}
                            onChange={(e) => setRole(i, { count: Number(e.target.value) || 1 })}
                            aria-label={`角色 ${i + 1} 人數`}
                          />
                        </div>
                        {roles.length > 1 ? (
                          <Button type="button" variant="ghost" size="sm" className="self-start sm:self-end" onClick={() => removeRole(i)}>
                            移除
                          </Button>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="meeting_mode">
                    聚會／面談形式 <ReqMark />
                  </Label>
                  <select
                    id="meeting_mode"
                    name="meeting_mode"
                    className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
                    defaultValue="online"
                    aria-required
                  >
                    {MEETING_MODE_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="deadline">
                    招募／合作截止日期 <ReqMark />
                  </Label>
                  <Input id="deadline" name="deadline" type="date" aria-required />
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button type="button" variant="outline" onClick={() => setTab("1")}>
                    上一步
                  </Button>
                  <Button type="button" onClick={() => setTab("3")}>
                    下一步：聯絡與可見度
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="3" forceMount className="space-y-6 data-[state=inactive]:hidden">
                <div className="space-y-3 rounded-xl border border-border/80 bg-muted/25 p-4">
                  <Label>
                    創辦人 WhatsApp（僅限平台管理員聯絡，不公開） <ReqMark />
                  </Label>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    用於帳戶安全或法遵必要時由管理員聯絡；不會展示在公開項目頁。
                  </p>
                  <div className="grid gap-3 sm:grid-cols-5">
                    <div className="sm:col-span-2">
                      <select
                        name="founder_whatsapp_cc"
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
                        name="founder_whatsapp_local"
                        placeholder="手機號碼（勿含國碼）或選「其他」後填 +國碼號碼"
                        inputMode="tel"
                        aria-required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="deck_url">
                    簡報／參考連結 <ReqMark />
                  </Label>
                  <Input id="deck_url" name="deck_url" type="url" placeholder="https://…" aria-required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="visibility">
                    列表可見度 <ReqMark />
                  </Label>
                  <select
                    id="visibility"
                    name="visibility"
                    className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
                    defaultValue="public"
                    aria-required
                  >
                    {VISIBILITY_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <ul className="list-disc space-y-2 pl-5 text-xs leading-relaxed text-muted-foreground">
                    {VISIBILITY_OPTIONS.map((o) => (
                      <li key={o.value} className="break-words pl-0.5">
                        <span className="font-medium text-foreground">{o.label}</span>：{o.hint}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                  <Button type="button" variant="outline" onClick={() => setTab("2")}>
                    上一步
                  </Button>
                  <Button type="submit" className="min-h-11 w-full shadow-soft sm:w-auto">
                    建立項目
                  </Button>
                  <Button variant="secondary" type="button" className="min-h-11 w-full sm:w-auto" asChild>
                    <Link href="/projects">取消</Link>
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
