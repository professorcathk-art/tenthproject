import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "申請已送出" };

export default function ApplicationSubmittedPage({ params }: { params: { slug: string } }) {
  return (
    <div className="mx-auto min-w-0 max-w-lg py-10">
      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle className="text-2xl tracking-tight">申請已送出</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <p>我們已收到你的申請。創辦人會於後台審閱；若獲邀進一步溝通，將透過你填寫的聯絡方式與你聯絡。</p>
          <p>你亦可隨時在「會員後台 → 我的申請」查看狀態。</p>
          <div className="flex flex-col gap-2 pt-2 sm:flex-row">
            <Button asChild className="min-h-11 w-full sm:w-auto">
              <Link href={`/projects/${params.slug}`}>返回項目頁</Link>
            </Button>
            <Button variant="outline" asChild className="min-h-11 w-full sm:w-auto">
              <Link href="/dashboard/applications">查看我的申請</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
