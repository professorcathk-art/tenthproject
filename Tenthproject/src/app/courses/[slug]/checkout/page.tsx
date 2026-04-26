"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CourseCheckoutPage({ params }: { params: { slug: string } }) {
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function pay() {
    setMsg(null);
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: params.slug }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg(data.error || "無法建立付款工作階段");
        return;
      }
      if (data.url) window.location.href = data.url;
    } catch {
      setMsg("網絡錯誤");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto min-w-0 max-w-lg space-y-6">
      <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.05] via-card to-card px-4 py-6 shadow-soft sm:px-6">
        <h1 className="text-balance text-2xl font-bold tracking-tight text-foreground">課程結帳</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          此頁僅向完成 Webinar 篩選後的學員分享；請先登入帳戶再結帳。
        </p>
        <p className="mt-3 rounded-lg border border-border/60 bg-muted/30 px-3 py-2 text-xs leading-relaxed text-muted-foreground">
          部署提示：設定 <code className="rounded bg-muted px-1">STRIPE_SECRET_KEY</code> 與{" "}
          <code className="rounded bg-muted px-1">STRIPE_COURSE_PRICE_ID</code>；建議對此 URL 使用 <code className="rounded bg-muted px-1">noindex</code>。
        </p>
      </div>
      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle>Stripe 結帳</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {msg ? <p className="text-sm text-destructive">{msg}</p> : null}
          <Button type="button" disabled={loading} onClick={pay} className="min-h-11 w-full shadow-soft">
            {loading ? "處理中…" : "使用 Stripe 結帳"}
          </Button>
          <Button variant="outline" asChild className="min-h-11 w-full">
            <Link href={`/courses/${params.slug}`}>返回課程頁</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
