import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "需求已送出" };

export default function ConsultingBookSentPage() {
  return (
    <div className="mx-auto max-w-lg py-10">
      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle className="text-2xl tracking-tight">已收到你的顧問需求</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <p>團隊會檢視你提交的問題與預算區間，並在合理時間內與你聯絡安排下一步。</p>
          <div className="flex flex-col gap-2 pt-2 sm:flex-row">
            <Button variant="outline" asChild>
              <Link href="/consulting">返回顧問服務</Link>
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
