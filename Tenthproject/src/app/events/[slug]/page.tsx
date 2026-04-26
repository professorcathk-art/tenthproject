import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

type Props = { params: { slug: string } };

export default async function EventDetailPage({ params }: Props) {
  const supabase = await createClient();
  if (!supabase) notFound();
  const { data: e } = await supabase.from("tp_events").select("*").eq("slug", params.slug).maybeSingle();
  if (!e) notFound();

  return (
    <div className="mx-auto min-w-0 max-w-2xl space-y-6">
      <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.05] via-card to-[#EFFFF4] px-4 py-6 shadow-soft sm:px-6">
        <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground">{e.title}</h1>
        <p className="mt-2 text-sm font-medium text-primary sm:text-base">{e.starts_at || "日期待定"}</p>
      </div>
      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-foreground">活動簡介</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          {e.summary ? <p>{e.summary}</p> : null}
          {e.body ? <p className="whitespace-pre-wrap">{e.body}</p> : null}
          {!e.summary && !e.body ? <p className="text-muted-foreground/80">詳情將於稍後更新。</p> : null}
        </CardContent>
        <CardFooter className="flex-col gap-2 border-t border-border/60 pt-4 sm:flex-row sm:justify-between">
          <Button variant="outline" asChild className="min-h-11 w-full sm:w-auto">
            <Link href="/events">返回活動列表</Link>
          </Button>
          <Button asChild className="min-h-11 w-full shadow-soft sm:w-auto">
            <Link href={`/events/${params.slug}/register`}>立即報名</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
