import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { deskSlug, getDeskBySlug, userIsDeskMember, userIsFounder } from "@/lib/data/desks";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = { params: { slug: string } };

export default async function DataRoomPage({ params }: Props) {
  const supabase = await createClient();
  if (!supabase) notFound();
  const desk = await getDeskBySlug(supabase, params.slug);
  if (!desk) notFound();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(`/auth/login?next=/projects/${deskSlug(desk)}/dataroom`);

  const founder = await userIsFounder(supabase, desk.id, user.id);
  const member = await userIsDeskMember(supabase, desk.id, user.id);
  if (!founder && !member) {
    return (
      <div className="mx-auto max-w-lg space-y-4 rounded-2xl border border-border/80 bg-card p-8 text-center shadow-soft">
        <h1 className="text-2xl font-bold text-foreground">資料室權限不足</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          僅限項目創辦人或已獲批的團隊成員進入。若你已提交申請，請待創辦人審批後再試。
        </p>
        <Link href={`/projects/${deskSlug(desk)}`} className="inline-block text-sm font-medium text-primary underline">
          返回項目頁
        </Link>
      </div>
    );
  }

  const notesRes = await supabase
    .from("tp_data_room_notes")
    .select("id, body, created_at, author_id")
    .eq("desk_id", desk.id)
    .order("created_at", { ascending: false })
    .limit(30);
  const notes = notesRes.error ? [] : notesRes.data || [];

  return (
    <div className="min-w-0 space-y-8">
      <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.05] via-card to-card px-4 py-5 shadow-soft sm:px-6">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">資料室</h1>
        <p className="mt-1 text-muted-foreground">{desk.name}</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border/80 shadow-soft">
          <CardHeader>
            <CardTitle>項目概覽</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>{desk.description || "—"}</p>
            <p>簡報／連結：{desk.deck_url || desk.funding_needs || "請與創辦人線下分享"}</p>
          </CardContent>
        </Card>
        <Card className="border-border/80 shadow-soft">
          <CardHeader>
            <CardTitle>備註與更新</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {(notes || []).length === 0 ? (
              <p>尚無留言。成員與創辦人可在此記錄盡職調查與項目更新（依資料庫設定寫入）。</p>
            ) : (
              <ul className="space-y-3">
                {(notes || []).map((n: { id: string; body: string; created_at: string }) => (
                  <li key={n.id} className="rounded-md border p-3">
                    <p>{n.body}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{n.created_at}</p>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
