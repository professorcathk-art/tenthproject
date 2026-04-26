import { submitContactInquiryAction } from "@/app/actions/leads-redirect";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const metadata = { title: "聯絡我們" };

export default function ContactPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <div className="mx-auto min-w-0 max-w-xl space-y-8">
      <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.05] via-card to-card px-4 py-6 shadow-soft sm:px-6">
        <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground">聯絡我們</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          商務查詢、合作提案與一般用戶支援。我們會以繁體中文為主回覆。
        </p>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          <li>
            <span className="font-medium text-foreground">電郵</span> — hello@tenthproject.com（建議優先使用下方表單，以便分類跟進）
          </li>
          <li>
            <span className="font-medium text-foreground">WhatsApp</span> — 商務與活動聯絡可於表單中留下號碼
          </li>
          <li>
            <span className="font-medium text-foreground">社群</span> — LinkedIn、Instagram 等連結將陸續於此頁更新
          </li>
        </ul>
      </div>
      {searchParams.error ? <p className="text-sm text-destructive">{searchParams.error}</p> : null}
      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle>查詢表單</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={submitContactInquiryAction} className="space-y-4">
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
              <Label htmlFor="subject">主旨</Label>
              <Input id="subject" name="subject" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">訊息 *</Label>
              <Textarea id="message" name="message" required rows={5} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">備註電話（可選）</Label>
              <Input id="phone" name="phone" />
            </div>
            <Button type="submit" className="min-h-11 w-full sm:w-auto">
              送出
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
