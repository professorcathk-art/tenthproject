import Link from "next/link";
import { redirect } from "next/navigation";
import {
  createWebinarTimeslotAction,
  deleteWebinarTimeslotAction,
  setWebinarTimeslotActiveAction,
} from "@/app/actions/webinar-21day";
import { createClient } from "@/lib/supabase/server";
import { listAllWebinarRegistrationsAdmin, listAllWebinarTimeslotsAdmin } from "@/lib/data/webinar-timeslots";
import { isWebinar21dayAdminEmail } from "@/lib/webinar-admin";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata = { title: "分享會（21天）管理" };

async function requireWebinarAdmin(): Promise<void> {
  const sb = await createClient();
  if (!sb) redirect("/dashboard");
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user?.email || !isWebinar21dayAdminEmail(user.email)) {
    redirect("/dashboard");
  }
}

export default async function Webinar21dayAdminPage({
  searchParams,
}: {
  searchParams: { error?: string; created?: string; updated?: string; deleted?: string };
}) {
  await requireWebinarAdmin();
  const slots = await listAllWebinarTimeslotsAdmin();
  const regs = await listAllWebinarRegistrationsAdmin();
  const adminConfigured = Boolean(process.env.WEBINAR_21DAY_ADMIN_EMAILS?.trim());

  return (
    <div className="space-y-10">
      {searchParams.error ? (
        <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {searchParams.error}
        </p>
      ) : null}
      {searchParams.created ? (
        <p className="rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-sm text-foreground">已建立時段。</p>
      ) : null}
      {searchParams.updated ? (
        <p className="rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-sm text-foreground">已更新狀態。</p>
      ) : null}
      {searchParams.deleted ? (
        <p className="rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-sm text-foreground">已刪除時段。</p>
      ) : null}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">《21天造出AI工具站》— 時段與登記</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          公開頁：<Link href="/activities" className="font-medium text-primary underline">/activities</Link>
          {" · "}
          匯出 CSV（需已登入管理員帳戶）：
          <a href="/api/admin/webinar-registrations/csv" className="ml-1 font-medium text-primary underline">
            下載
          </a>
        </p>
        {!adminConfigured ? (
          <p className="mt-3 rounded-lg border border-amber-500/30 bg-amber-500/5 px-3 py-2 text-sm text-amber-900 dark:text-amber-100">
            請在伺服器環境變數設定 <code className="rounded bg-muted px-1">WEBINAR_21DAY_ADMIN_EMAILS</code>{" "}
           （逗號分隔電郵）後重新部署，此頁才會開放給指定管理員。
          </p>
        ) : null}
      </div>

      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle>新增時段</CardTitle>
          <CardDescription>標籤會顯示在報名下拉選單（例：4月23日 星期四 8:00 PM）。容量滿或時間已過會自動從公開列表隱藏。</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={createWebinarTimeslotAction} className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="slot-label">顯示標籤 *</Label>
              <Input id="slot-label" name="label" required placeholder="4月23日 星期四 8:00 PM（HKT）" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slot-start">開始時間 *</Label>
              <Input id="slot-start" name="starts_at" type="datetime-local" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slot-cap">名額上限</Label>
              <Input id="slot-cap" name="capacity" type="number" min={1} max={10000} defaultValue={100} />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" className="min-h-11 shadow-soft">
                建立時段
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle>時段列表</CardTitle>
          <CardDescription>可暫停或刪除；刪除會一併移除該時段的所有登記。</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          {slots.length === 0 ? (
            <p className="text-sm text-muted-foreground">尚無時段。</p>
          ) : (
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="pb-2 pr-3 font-medium">標籤</th>
                  <th className="pb-2 pr-3 font-medium">開始（UTC 存庫）</th>
                  <th className="pb-2 pr-3 font-medium">報名／容量</th>
                  <th className="pb-2 pr-3 font-medium">狀態</th>
                  <th className="pb-2 font-medium">操作</th>
                </tr>
              </thead>
              <tbody>
                {slots.map((s) => {
                  const past = new Date(s.starts_at) <= new Date();
                  return (
                    <tr key={s.id} className="border-b border-border/60">
                      <td className="py-3 pr-3 align-top">{s.label}</td>
                      <td className="py-3 pr-3 align-top text-muted-foreground">{s.starts_at}</td>
                      <td className="py-3 pr-3 align-top">
                        {s.spots_taken} / {s.capacity}
                        {past ? <span className="ml-2 text-xs text-amber-700">已過期</span> : null}
                      </td>
                      <td className="py-3 pr-3 align-top">{s.is_active ? "開放" : "暫停"}</td>
                      <td className="py-3 align-top">
                        <div className="flex flex-wrap gap-2">
                          <form action={setWebinarTimeslotActiveAction}>
                            <input type="hidden" name="id" value={s.id} />
                            <input type="hidden" name="is_active" value={s.is_active ? "false" : "true"} />
                            <Button type="submit" variant="outline" size="sm" className="min-h-9">
                              {s.is_active ? "暫停" : "恢復"}
                            </Button>
                          </form>
                          <form action={deleteWebinarTimeslotAction} onSubmit={(e) => !confirm("確定刪除此時段及所有登記？") && e.preventDefault()}>
                            <input type="hidden" name="id" value={s.id} />
                            <Button
                              type="submit"
                              variant="outline"
                              size="sm"
                              className="min-h-9 border-destructive/50 text-destructive hover:bg-destructive/10"
                            >
                              刪除
                            </Button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>

      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle>登記列表</CardTitle>
          <CardDescription>共 {regs.length} 筆</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          {regs.length === 0 ? (
            <p className="text-sm text-muted-foreground">尚無登記。</p>
          ) : (
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="pb-2 pr-3 font-medium">時間</th>
                  <th className="pb-2 pr-3 font-medium">時段</th>
                  <th className="pb-2 pr-3 font-medium">姓名</th>
                  <th className="pb-2 pr-3 font-medium">電郵</th>
                  <th className="pb-2 font-medium">WhatsApp</th>
                </tr>
              </thead>
              <tbody>
                {regs.map((r) => (
                  <tr key={r.id} className="border-b border-border/60">
                    <td className="py-2 pr-3 text-muted-foreground">{r.created_at}</td>
                    <td className="py-2 pr-3">{r.timeslot_label}</td>
                    <td className="py-2 pr-3">{r.name}</td>
                    <td className="py-2 pr-3">{r.email}</td>
                    <td className="py-2">{r.whatsapp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
