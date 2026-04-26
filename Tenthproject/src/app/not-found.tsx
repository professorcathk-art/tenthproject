import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center py-16 text-center">
      <p className="text-sm font-medium text-primary">404</p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">找不到此頁面</h1>
      <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
        連結可能已過期，或內容已遷移。你可返回首頁繼續瀏覽項目與活動。
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/">返回首頁</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/projects">瀏覽項目</Link>
        </Button>
      </div>
    </div>
  );
}
