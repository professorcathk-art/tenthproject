"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/projects", label: "項目與路演" },
  { href: "/consulting", label: "AI 顧問" },
  { href: "/events", label: "活動" },
  { href: "/courses", label: "課程" },
  { href: "/investors", label: "投資者" },
  { href: "/about", label: "關於" },
  { href: "/contact", label: "聯絡" },
];

function navActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="group flex min-w-0 items-center gap-2 text-lg font-semibold tracking-tight text-foreground">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary text-xs font-bold text-primary-foreground shadow-sm ring-1 ring-black/5"
            aria-hidden
          >
            TP
          </span>
          <span className="truncate transition-opacity group-hover:opacity-80">Tenthproject</span>
        </Link>
        <nav className="hidden items-center gap-0.5 md:flex" aria-label="主要選單">
          {nav.map((item) => {
            const active = navActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-accent text-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Button variant="ghost" size="sm" className="hidden text-muted-foreground sm:inline-flex" asChild>
            <Link href="/dashboard">後台</Link>
          </Button>
          <Button size="sm" className="shadow-sm" asChild>
            <Link href="/auth/login">登入</Link>
          </Button>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border/80 bg-card text-foreground shadow-sm md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "關閉選單" : "開啟選單"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? (
              <span className="text-lg leading-none" aria-hidden>
                ×
              </span>
            ) : (
              <span className="flex flex-col gap-1" aria-hidden>
                <span className="block h-0.5 w-4 rounded-full bg-foreground" />
                <span className="block h-0.5 w-4 rounded-full bg-foreground" />
                <span className="block h-0.5 w-4 rounded-full bg-foreground" />
              </span>
            )}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-foreground/10 backdrop-blur-[2px] md:hidden"
            aria-hidden
            tabIndex={-1}
            onClick={() => setMenuOpen(false)}
          />
          <div
            id="mobile-nav"
            className="fixed inset-x-0 top-14 z-50 max-h-[min(70vh,calc(100dvh-3.5rem))] overflow-y-auto border-b border-border/80 bg-card/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] shadow-soft backdrop-blur-xl md:hidden"
            role="dialog"
            aria-label="行動版選單"
          >
            <nav className="flex flex-col gap-1" aria-label="行動版主要選單">
              {nav.map((item) => {
                const active = navActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-lg px-3 py-3 text-sm font-medium",
                      active ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/dashboard"
                className="mt-2 rounded-lg border border-border/80 px-3 py-3 text-sm font-medium text-foreground hover:bg-muted/50"
              >
                會員後台
              </Link>
            </nav>
          </div>
        </>
      ) : null}
    </header>
  );
}
