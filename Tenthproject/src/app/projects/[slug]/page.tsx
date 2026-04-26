import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { deskSlug, getDeskBySlug } from "@/lib/data/desks";
import { listingFormatLabel, meetingModeLabel, visibilityLabel } from "@/lib/field-options";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props) {
  const supabase = await createClient();
  if (!supabase) return { title: "項目" };
  const d = await getDeskBySlug(supabase, params.slug);
  return { title: d?.name || "項目" };
}

export default async function ProjectDetailPage({
  params,
  searchParams,
}: Props & { searchParams: { error?: string } }) {
  const supabase = await createClient();
  if (!supabase) notFound();
  const desk = await getDeskBySlug(supabase, params.slug);
  if (!desk) notFound();

  const { data: roles } = await supabase.from("desk_roles").select("*").eq("desk_id", desk.id);

  return (
    <div className="min-w-0 space-y-8">
      {searchParams.error ? (
        <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {searchParams.error}
        </p>
      ) : null}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap gap-2">
            <Badge>{desk.listing_kind === "roadshow" ? "路演" : "項目"}</Badge>
            <Badge variant="outline">{desk.status}</Badge>
            {desk.listing_format ? (
              <Badge variant="outline" className="font-normal">
                {listingFormatLabel(desk.listing_format)}
              </Badge>
            ) : null}
            {desk.location_mode ? (
              <Badge variant="outline">{meetingModeLabel(desk.location_mode)}</Badge>
            ) : null}
            {desk.listing_visibility ? (
              <Badge variant="outline">{visibilityLabel(desk.listing_visibility)}</Badge>
            ) : null}
          </div>
          <h1 className="mt-3 text-balance break-words text-2xl font-bold sm:text-3xl">{desk.name}</h1>
          <p className="mt-2 text-pretty text-base text-muted-foreground sm:text-lg">{desk.pitch}</p>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:items-end">
          <Button asChild className="min-h-11 w-full sm:w-auto">
            <Link href={`/projects/${deskSlug(desk)}/apply`}>申請加入</Link>
          </Button>
          <Button variant="secondary" asChild className="min-h-11 w-full border border-border sm:w-auto">
            <Link href={`/projects/${deskSlug(desk)}/dataroom`}>資料室</Link>
          </Button>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border/80 shadow-soft lg:col-span-2">
          <CardHeader>
            <CardTitle>項目說明</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>{desk.description || "—"}</p>
            <p>
              <span className="font-semibold text-foreground">期望合作：</span>
              {desk.expectations || "—"}
            </p>
            <p>
              <span className="font-semibold text-foreground">資金／資源需求：</span>
              {desk.funding_needs || "—"}
            </p>
            {desk.deck_url ? (
              <p>
                <span className="font-semibold text-foreground">簡報／參考連結：</span>
                <a href={desk.deck_url} className="text-primary underline" target="_blank" rel="noreferrer">
                  開啟連結
                </a>
              </p>
            ) : null}
            {desk.role_types_summary ? (
              <p>
                <span className="font-semibold text-foreground">招募角色（概要）：</span>
                {desk.role_types_summary}
              </p>
            ) : null}
            {desk.target_date ? (
              <p>
                <span className="font-semibold text-foreground">截止日期：</span>
                {desk.target_date}
              </p>
            ) : null}
          </CardContent>
        </Card>
        <Card className="border-border/80 shadow-soft">
          <CardHeader>
            <CardTitle>開放角色</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {(roles || []).length === 0 ? (
              <p className="text-muted-foreground">創辦人尚未列出細項角色，您仍可在申請表自填可貢獻方向。</p>
            ) : (
              (roles || []).map((r: { id: string; title: string; count: number; skills_description?: string }) => (
                <div key={r.id} className="rounded-lg border p-3">
                  <p className="font-medium">{r.title}</p>
                  <p className="text-muted-foreground">名額：{r.count}</p>
                  {r.skills_description ? <p className="mt-1 text-muted-foreground">{r.skills_description}</p> : null}
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
