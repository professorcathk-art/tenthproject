"use client";

import Link from "next/link";
import { applyToDeskAction } from "@/app/actions/desk";
import { PHONE_COUNTRY_OPTIONS } from "@/lib/field-options";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type RoleOpt = { id: string; title: string };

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
  return (
    <div className="mx-auto min-w-0 max-w-xl space-y-6">
      <div>
        <h1 className="text-balance break-words text-xl font-bold tracking-tight sm:text-2xl">申請加入：{deskName}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          以下欄位皆為必填。申請會寫入資料庫並通知創辦人審批；請勿提交與項目無關的內容。
        </p>
      </div>
      {initialError ? (
        <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {initialError}
        </p>
      ) : null}
      <Card className="border-border/80 shadow-sm">
        <CardHeader>
          <CardTitle>申請表</CardTitle>
          <CardDescription>請認真填寫；創辦人會依此評估是否邀請你進一步對談。</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={applyToDeskAction} className="space-y-4">
            <input type="hidden" name="desk_id" value={deskId} />
            <input type="hidden" name="return_slug" value={slug} />
            <div className="space-y-2">
              <Label htmlFor="selected_role">申請角色 *</Label>
              <select
                id="selected_role"
                name="selected_role"
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                defaultValue=""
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
              <Label htmlFor="founder_message">給創辦人的留言 *</Label>
              <Textarea
                id="founder_message"
                name="founder_message"
                required
                minLength={10}
                rows={3}
                placeholder="例：為何對此項目有興趣、可投入的時間…"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="statement">自我介紹與動機 *</Label>
              <Textarea id="statement" name="statement" required minLength={10} rows={4} />
            </div>
            <div className="space-y-3 rounded-lg border border-border/80 bg-muted/20 p-4">
              <Label>聯絡 WhatsApp *</Label>
              <p className="text-xs text-muted-foreground">供創辦人或平台於必要時聯絡；請填寫有效號碼。</p>
              <div className="grid gap-3 sm:grid-cols-5">
                <div className="sm:col-span-2">
                  <select
                    name="applicant_whatsapp_cc"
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
                    name="applicant_whatsapp_local"
                    required
                    placeholder="手機號碼（勿含國碼）"
                    inputMode="tel"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="background">背景／相關經驗 *</Label>
              <Textarea id="background" name="background" required rows={3} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="why_join">為何想加入此項目 *</Label>
              <Textarea id="why_join" name="why_join" required rows={3} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="value_bring">可帶來的價值 *</Label>
              <Textarea id="value_bring" name="value_bring" required rows={3} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="portfolio_url">作品／LinkedIn／網站 *</Label>
              <Input id="portfolio_url" name="portfolio_url" required placeholder="https://… 或填「無」" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="availability">可配合時間／時區 *</Label>
              <Input id="availability" name="availability" required placeholder="例：週末晚上、香港時間平日上午" />
            </div>
            <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:flex-wrap">
              <Button type="submit" className="min-h-11 w-full shadow-sm sm:w-auto">
                送出申請
              </Button>
              <Button variant="outline" type="button" className="min-h-11 w-full sm:w-auto" asChild>
                <Link href={`/projects/${slug}`}>返回項目</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
