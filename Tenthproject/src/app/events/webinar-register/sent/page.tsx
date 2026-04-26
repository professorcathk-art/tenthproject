import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Webinar 報名已送出" };

export default function WebinarRegisterSentPage() {
  return (
    <div className="mx-auto max-w-lg py-10">
      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle className="text-2xl tracking-tight">Webinar 報名成功</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <p>我們已收到你的報名。開課或活動詳情將以電郵通知，請留意收件匣（及垃圾郵件匣）。</p>
          <div className="flex flex-col gap-2 pt-2 sm:flex-row">
            <Button variant="outline" asChild>
              <Link href="/events">返回活動列表</Link>
            </Button>
            <Button asChild>
              <Link href="/">返回首頁</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
