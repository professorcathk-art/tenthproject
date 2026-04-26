import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "訊息已送出" };

export default function ContactSentPage() {
  return (
    <div className="mx-auto max-w-lg py-10">
      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle className="text-2xl tracking-tight">已收到你的查詢</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <p>我們會盡快以電郵或你提供的聯絡方式回覆。若為緊急事項，請於訊息中註明。</p>
          <div className="flex flex-col gap-2 pt-2 sm:flex-row">
            <Button variant="outline" asChild>
              <Link href="/contact">返回聯絡頁</Link>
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
