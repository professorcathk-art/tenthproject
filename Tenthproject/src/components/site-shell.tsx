import Link from "next/link";

export { SiteHeader } from "@/components/site-header";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/80 bg-muted/30 py-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <p className="text-sm font-semibold tracking-tight text-foreground">Tenthproject</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            連結創辦人與資本—路演、盡職調查與 AI 流程顧問。香港出發，繁中為主。
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">平台</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/projects" className="transition-colors hover:text-primary">
                瀏覽項目
              </Link>
            </li>
            <li>
              <Link href="/projects/new" className="transition-colors hover:text-primary">
                發佈項目
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="transition-colors hover:text-primary">
                會員後台
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">服務</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/consulting" className="transition-colors hover:text-primary">
                AI 與流程顧問
              </Link>
            </li>
            <li>
              <Link href="/events" className="transition-colors hover:text-primary">
                Webinar
              </Link>
            </li>
            <li>
              <Link href="/courses" className="transition-colors hover:text-primary">
                課程
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">聯絡</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/contact" className="transition-colors hover:text-primary">
                聯絡我們
              </Link>
            </li>
            <li>
              <Link href="/investors" className="transition-colors hover:text-primary">
                投資者網絡
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl px-4 text-center text-xs text-muted-foreground sm:px-6">
        © {new Date().getFullYear()} Tenthproject · 香港 · 與 DeskerHK 應用程式共用 Supabase 資料庫。
      </p>
    </footer>
  );
}
