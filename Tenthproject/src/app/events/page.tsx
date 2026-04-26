import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "活動與 Webinar" };

type EventRow = { id: string; slug: string; title: string; summary: string | null; starts_at: string | null };

export default async function EventsPage({ searchParams }: { searchParams: { error?: string; success?: string } }) {
  const supabase = await createClient();
  let events: EventRow[] = [];
  if (supabase) {
    const { data, error } = await supabase.from("tp_events").select("*").order("starts_at", { ascending: true });
    if (!error && data) events = data as EventRow[];
  }

  return (
    <div className="mx-auto min-w-0 max-w-4xl space-y-8">
      <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.05] via-card to-[#EFFFF4] px-4 py-6 shadow-soft sm:px-6">
        <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground">活動與分享會</h1>
        <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          免費 Webinar、主題分享與報名活動。若列表暫時為空，代表我們正在更新檔期；可先登記 Webinar，活動上架後會以電郵通知。
        </p>
        <Button asChild className="mt-5 min-h-11 shadow-soft" variant="secondary">
          <Link href="/events/webinar-register">免費報名 Webinar</Link>
        </Button>
      </div>
      {searchParams.error ? (
        <p className="text-sm text-destructive">{searchParams.error}</p>
      ) : null}
      {searchParams.success ? <p className="text-sm text-secondary">報名已記錄。</p> : null}
      {events.length === 0 ? (
        <p className="rounded-xl border border-border/80 bg-muted/20 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
          目前沒有開放中的活動。管理員於後台新增活動後，將自動顯示於此列表。
        </p>
      ) : (
        <ul className="grid gap-6 md:grid-cols-2">
          {events.map((e) => (
            <li key={e.id}>
              <Card className="h-full border-border/80 shadow-soft transition-shadow duration-300 hover:-translate-y-0.5 hover:shadow-glow">
                <CardHeader>
                  <CardTitle className="text-balance">{e.title}</CardTitle>
                  <CardDescription>{e.starts_at || "日期待定"}</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">{e.summary}</CardContent>
                <CardFooter className="flex-col gap-2 sm:flex-row sm:justify-end">
                  <Button asChild variant="outline" size="sm" className="min-h-10 w-full sm:w-auto">
                    <Link href={`/events/${e.slug}`}>詳情</Link>
                  </Button>
                  <Button asChild size="sm" className="min-h-10 w-full sm:w-auto">
                    <Link href={`/events/${e.slug}/register`}>報名</Link>
                  </Button>
                </CardFooter>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
