import Link from "next/link";
import { redirect } from "next/navigation";
import { completeWebOnboardingAction } from "@/app/actions/onboarding";
import { createClient } from "@/lib/supabase/server";
import { hasCompletedWebOnboarding } from "@/lib/onboarding";
import { ONBOARDING_ROLE_OPTIONS } from "@/lib/field-options";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const metadata = { title: "完成個人檔案" };

export default async function OnboardingPage({
  searchParams,
}: {
  searchParams: { next?: string; error?: string };
}) {
  const supabase = await createClient();
  if (!supabase) {
    return <p className="text-sm text-muted-foreground">請設定 Supabase 環境變數。</p>;
  }
  const nextRaw = (searchParams.next || "/dashboard").trim();
  const next =
    nextRaw.startsWith("/") && !nextRaw.startsWith("//") && !nextRaw.startsWith("/onboarding")
      ? nextRaw
      : "/dashboard";

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect(`/auth/login?next=${encodeURIComponent(`/onboarding?next=${encodeURIComponent(next)}`)}`);
  }

  const done = await hasCompletedWebOnboarding(supabase, user.id);
  if (done) redirect(next.startsWith("/") ? next : "/dashboard");

  return (
    <div className="mx-auto min-w-0 max-w-lg space-y-6">
      <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.06] via-card to-card px-4 py-6 shadow-soft sm:px-6">
        <h1 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">歡迎使用 Tenthproject</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          為配對合適的項目與機會，請花約一分鐘完成以下資料。僅供平台內部使用，不會公開顯示於項目頁。標有{" "}
          <span className="font-semibold text-primary">*</span> 者為必填。
        </p>
      </div>
      {searchParams.error ? (
        <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {searchParams.error}
        </p>
      ) : null}
      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle>簡短問卷</CardTitle>
          <CardDescription>完成後即可發佈項目或申請加入他人項目。</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={completeWebOnboardingAction} className="space-y-4">
            <input type="hidden" name="next" value={next} />
            <div className="space-y-2">
              <Label htmlFor="primary_role">
                你目前的身份 <span className="font-semibold text-primary">*</span>
              </Label>
              <select
                id="primary_role"
                name="primary_role"
                required
                className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
                defaultValue=""
              >
                <option value="" disabled>
                  請選擇
                </option>
                {ONBOARDING_ROLE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="affiliation">
                公司／學校／機構名稱（無可填「無」）<span className="font-semibold text-primary">*</span>
              </Label>
              <Input id="affiliation" name="affiliation" required placeholder="例：某某有限公司 或 無" className="h-11" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">
                一句話自我介紹 <span className="font-semibold text-primary">*</span>
              </Label>
              <Textarea id="bio" name="bio" required rows={3} placeholder="例：三年 SaaS 產品經驗，關注 B2B 變現" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="intent">
                你希望在 Tenthproject 做什麼？ <span className="font-semibold text-primary">*</span>
              </Label>
              <Textarea
                id="intent"
                name="intent"
                required
                rows={3}
                placeholder="例：為自己的項目找技術合夥人；或了解路演活動"
              />
            </div>
            <Button type="submit" className="min-h-11 w-full shadow-soft">
              送出並繼續
            </Button>
            <Button variant="ghost" type="button" className="min-h-11 w-full" asChild>
              <Link href="/">返回首頁</Link>
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
