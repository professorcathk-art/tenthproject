import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props) {
  const supabase = await createClient();
  if (!supabase) return { title: "報名已送出" };
  const { data: e } = await supabase.from("tp_events").select("title").eq("slug", params.slug).maybeSingle();
  return { title: e?.title ? `已報名：${e.title}` : "報名已送出" };
}

export default async function EventRegisterSentPage({ params }: Props) {
  const supabase = await createClient();
  if (!supabase) notFound();
  const { data: e } = await supabase.from("tp_events").select("title").eq("slug", params.slug).maybeSingle();
  if (!e) notFound();

  return (
    <div className="mx-auto max-w-lg py-10">
      <Card className="border-border/80 shadow-soft">
        <CardHeader>
          <CardTitle className="text-2xl tracking-tight">報名已送出</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <p>
            活動「<span className="font-medium text-foreground">{e.title}</span>」的報名我們已收到。如有變更將以電郵聯絡。
          </p>
          <div className="flex flex-col gap-2 pt-2 sm:flex-row">
            <Button variant="outline" asChild>
              <Link href={`/events/${params.slug}`}>返回活動頁</Link>
            </Button>
            <Button asChild>
              <Link href="/events">所有活動</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
