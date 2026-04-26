import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "項目已建立" };

export default function ProjectPublishedPage({ searchParams }: { searchParams: { slug?: string } }) {
  const slug = (searchParams.slug ?? "").trim();
  if (!slug) {
    redirect("/projects/new?error=" + encodeURIComponent("缺少項目識別，請從發佈表單重新提交。"));
  }

  return (
    <div className="mx-auto min-w-0 max-w-lg py-10">
      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle className="text-2xl tracking-tight">項目已成功建立</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <p>你的招募列表已上傳。你可立即分享公開頁面連結，或到後台審批申請者。</p>
          <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:flex-wrap">
            <Button asChild className="min-h-11 w-full sm:w-auto">
              <Link href={`/projects/${slug}`}>查看公開頁面</Link>
            </Button>
            <Button variant="outline" asChild className="min-h-11 w-full sm:w-auto">
              <Link href="/dashboard/projects">前往我的項目</Link>
            </Button>
            <Button variant="ghost" asChild className="min-h-11 w-full sm:w-auto">
              <Link href="/projects">瀏覽所有項目</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
