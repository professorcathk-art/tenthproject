import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "後台總覽" };

export default function DashboardHomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">會員後台</h1>
      <p className="max-w-2xl text-sm text-muted-foreground">
        在此管理你發佈的招募、別人對你項目的申請，以及你本人提交的加入申請。活動報名與顧問紀錄亦可於側欄進入。
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="border-border/80 shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">我的項目</CardTitle>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/projects" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
              管理項目與審批
            </Link>
          </CardContent>
        </Card>
        <Card className="border-border/80 shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">我的申請</CardTitle>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/applications" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
              查看申請狀態
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
