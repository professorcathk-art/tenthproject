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
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type RoleRow = { title: string; count: number };

export function CreateDeskForm({ initialError }: { initialError?: string }) {
  const [roles, setRoles] = useState<RoleRow[]>([{ title: "", count: 1 }]);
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
        <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {initialError}
        </p>
      ) : null}
      <div>
        <h1 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">發佈項目／路演</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          以下欄位皆為必填。WhatsApp 僅供平台管理員於必要時聯絡你（例如審核或風險通報），不會公開顯示於項目頁。
        </p>
      </div>
      <Card className="border-border/80 shadow-sm">
        <CardHeader>
          <CardTitle>項目資料</CardTitle>
          <CardDescription>送出前請再次確認內容；建立後可於後台管理申請。</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={createDeskAction} className="space-y-6">
            <input type="hidden" name="role_needs_json" value={roleJson} readOnly aria-hidden />

            <div className="space-y-2">
              <Label htmlFor="title">項目／路演標題 *</Label>
              <Input id="title" name="title" required placeholder="例：跨境支付 MVP 招募" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="listing_kind">列表類型 *</Label>
              <select
                id="listing_kind"
                name="listing_kind"
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                defaultValue="project"
              >
                {LISTING_KIND_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="listing_format">招募性質 *</Label>
              <select
                id="listing_format"
                name="listing_format"
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                defaultValue=""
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
              <p className="text-xs text-muted-foreground">
                說明此列表屬於哪一類機會（與下方「聚會／面談形式」不同；後者描述線上或實體見面）。
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="pitch">一句簡介 *</Label>
              <Input id="pitch" name="pitch" required maxLength={150} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">完整描述 *</Label>
              <Textarea id="description" name="description" required rows={5} placeholder="背景、進度、需要什麼協助…" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="stage">階段 *</Label>
                <select
                  id="stage"
                  name="stage"
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                  defaultValue=""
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
                <Label htmlFor="industry">行業 *</Label>
                <select
                  id="industry"
                  name="industry"
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                  defaultValue=""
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
              <Label htmlFor="expectations">希望找到的人／合作方式 *</Label>
              <Textarea id="expectations" name="expectations" required rows={3} />
            </div>

            <div className="space-y-3 rounded-lg border border-border/80 bg-muted/20 p-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <Label>需要的角色 × 人數 *</Label>
                <Button type="button" variant="outline" size="sm" className="w-full shrink-0 sm:w-auto" onClick={addRole}>
                  新增一列
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">至少一列；例：「前端工程師」× 1。</p>
              <ul className="space-y-3">
                {roles.map((row, i) => (
                  <li key={i} className="flex flex-col gap-2 rounded-lg border border-border/60 bg-background/50 p-3 sm:flex-row sm:flex-wrap sm:items-end sm:border-0 sm:bg-transparent sm:p-0">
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
              <Label htmlFor="meeting_mode">聚會／面談形式 *</Label>
              <select
                id="meeting_mode"
                name="meeting_mode"
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                defaultValue="online"
              >
                {MEETING_MODE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="deadline">招募／合作截止日期 *</Label>
              <Input id="deadline" name="deadline" type="date" required />
            </div>

            <div className="space-y-3 rounded-lg border border-border/80 bg-muted/20 p-4">
              <Label>創辦人 WhatsApp（僅限平台管理員聯絡，不公開）*</Label>
              <p className="text-xs text-muted-foreground">
                用於帳戶安全、詐騙風險或法遵必要時由管理員聯絡；不會展示在公開項目頁。
              </p>
              <div className="grid gap-3 sm:grid-cols-5">
                <div className="sm:col-span-2">
                  <select
                    name="founder_whatsapp_cc"
                    required
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                    defaultValue="+852"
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
                    required
                    placeholder="手機號碼（勿含國碼）或選「其他」後填 +國碼號碼"
                    inputMode="tel"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="deck_url">簡報／參考連結 *</Label>
              <Input id="deck_url" name="deck_url" type="url" required placeholder="https://…" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="visibility">列表可見度 *</Label>
              <select
                id="visibility"
                name="visibility"
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                defaultValue="public"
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

            <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:flex-wrap">
              <Button type="submit" className="min-h-11 w-full shadow-sm sm:w-auto">
                建立項目
              </Button>
              <Button variant="outline" type="button" className="min-h-11 w-full sm:w-auto" asChild>
                <Link href="/projects">取消</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
