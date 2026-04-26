import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "登記已送出" };

export default function InvestorsSentPage() {
  return (
    <div className="mx-auto max-w-lg py-10">
      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle className="text-2xl tracking-tight">感謝登記投資者網絡</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <p>我們已記錄你的興趣與偏好。日後若有合適的 deal flow 或活動，會以你提供的聯絡方式通知。</p>
          <div className="flex flex-col gap-2 pt-2 sm:flex-row">
            <Button variant="outline" asChild>
              <Link href="/investors">返回投資者頁</Link>
            </Button>
            <Button asChild>
              <Link href="/projects">瀏覽項目</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
