import { submitWebinarInterestAction } from "@/app/actions/leads-redirect";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const metadata = { title: "免費 Webinar 報名" };

export default function WebinarRegisterPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <div className="mx-auto min-w-0 max-w-xl space-y-8">
      <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.05] via-card to-[#EFFFF4] px-4 py-6 shadow-soft sm:px-6">
        <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground">免費報名 Tenthproject Webinar</h1>
        <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          以實例拆解我們如何結合 AI、快速原型與產品思維，打造可持續變現的網上工具與流程。活動後僅向合適參加者發送付費課程連結，以保持節奏與品質。
        </p>
      </div>
      {searchParams.error ? <p className="text-sm text-destructive">{searchParams.error}</p> : null}
      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle>報名資料</CardTitle>
          <CardDescription>提交後你會收到確認與活動詳情（請留意電郵及垃圾郵件匣）。</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={submitWebinarInterestAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">姓名 *</Label>
              <Input id="name" name="name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">電郵 *</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="whatsapp">WhatsApp</Label>
              <Input id="whatsapp" name="whatsapp" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="interest_tags">感興趣（逗號分隔）</Label>
              <Input id="interest_tags" name="interest_tags" placeholder="課程, 顧問, 項目, 投資者網絡" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="learn_about">想學習什麼</Label>
              <Textarea id="learn_about" name="learn_about" rows={3} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hear_about">如何得知我們</Label>
              <Input id="hear_about" name="hear_about" />
            </div>
            <Button type="submit" className="min-h-11 w-full sm:w-auto">
              提交報名
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
