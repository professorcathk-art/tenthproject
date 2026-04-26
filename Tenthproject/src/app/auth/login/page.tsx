"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { mapAuthErrorMessage } from "@/lib/auth-errors";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/dashboard";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const sb = createClient();
    if (!sb) {
      setError("缺少 Supabase 公開設定（NEXT_PUBLIC_* 環境變數）。");
      setLoading(false);
      return;
    }
    const { error: err } = await sb.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (err) {
      setError(mapAuthErrorMessage(err.message));
      return;
    }
    router.push(next);
    router.refresh();
  }

  return (
    <Card className="mx-auto max-w-md border-border/80 shadow-soft ring-1 ring-primary/5">
      <CardHeader>
        <CardTitle className="text-2xl tracking-tight">登入</CardTitle>
        <p className="text-sm text-muted-foreground">使用已註冊電郵與密碼登入，以管理項目與申請。</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <div className="space-y-2">
            <Label htmlFor="email">電郵</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">密碼</Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <Button type="submit" className="min-h-11 w-full shadow-soft" disabled={loading}>
            {loading ? "登入中…" : "登入"}
          </Button>
          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            尚未有帳戶？請透過 Tenthproject 合作渠道或 DeskerHK 流動應用程式完成註冊；網上註冊開放時將於此頁更新。
          </p>
          <Button variant="outline" type="button" className="w-full" asChild>
            <Link href="/">返回首頁</Link>
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-lg py-8">
      <Suspense fallback={<p className="text-center text-sm text-muted-foreground">載入中…</p>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
