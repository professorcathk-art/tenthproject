import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { admitApplicantFormAction, rejectApplicantFormAction } from "@/app/actions/founder";
import { createClient } from "@/lib/supabase/server";
import { deskSlug } from "@/lib/data/desks";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function webExtraRecord(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const o = raw as Record<string, unknown>;
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(o)) {
    if (v == null) continue;
    if (typeof v === "string") out[k] = v;
    else out[k] = JSON.stringify(v);
  }
  return out;
}

type Props = { params: { id: string }; searchParams: { error?: string; success?: string } };

export default async function FounderApplicantsPage({ params, searchParams }: Props) {
  const supabase = await createClient();
  if (!supabase) notFound();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: desk } = await supabase.from("desks").select("*").eq("id", params.id).single();
  if (!desk || desk.founder_id !== user.id) notFound();

  const { data: apps } = await supabase
    .from("desk_applications")
    .select("id, applicant_id, selected_role, statement, status, created_at, web_extra")
    .eq("desk_id", params.id)
    .order("created_at", { ascending: false });

  const applicantIds = Array.from(new Set((apps || []).map((a: { applicant_id: string }) => a.applicant_id)));
  const { data: users } =
    applicantIds.length > 0
      ? await supabase.from("users").select("id, display_name, username").in("id", applicantIds)
      : { data: [] as { id: string; display_name: string | null; username: string }[] };

  const userMap = Object.fromEntries((users || []).map((u) => [u.id, u]));

  return (
    <div className="min-w-0 space-y-6">
      <div>
        <Link href="/dashboard/projects" className="text-sm text-primary underline">
          ← 返回我的項目
        </Link>
        <h1 className="mt-2 text-balance break-words text-xl font-bold sm:text-2xl">審批申請 · {desk.name}</h1>
        <p className="break-all text-sm text-muted-foreground">
          公開頁：<Link href={`/projects/${deskSlug(desk)}`} className="underline">{deskSlug(desk)}</Link>
        </p>
      </div>
      {searchParams.error ? <p className="text-sm text-destructive">{searchParams.error}</p> : null}
      {searchParams.success ? <p className="text-sm text-green-700">已更新。</p> : null}
      {(apps || []).length === 0 ? (
        <p className="text-muted-foreground">尚無申請。</p>
      ) : (
        <ul className="space-y-4">
          {(apps || []).map(
            (a: {
              id: string;
              applicant_id: string;
              selected_role: string;
              statement: string;
              status: string;
              web_extra?: unknown;
            }) => {
              const u = userMap[a.applicant_id];
              const name = u?.display_name || u?.username || a.applicant_id;
              const wx = webExtraRecord(a.web_extra);
              const founderMsg = wx.founder_message?.trim();
              return (
                <li key={a.id}>
                  <Card className="border-border/80 shadow-soft">
                    <CardHeader>
                      <CardTitle className="text-base">{name}</CardTitle>
                      <p className="text-xs text-muted-foreground">
                        角色：{a.selected_role} · 狀態：{a.status}
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                      {founderMsg ? (
                        <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
                          <p className="text-xs font-semibold uppercase tracking-wide text-primary">給創辦人的留言</p>
                          <p className="mt-1 whitespace-pre-wrap text-foreground">{founderMsg}</p>
                        </div>
                      ) : null}
                      {wx.whatsapp ? (
                        <p>
                          <span className="font-medium text-foreground">WhatsApp：</span>
                          {wx.whatsapp}
                        </p>
                      ) : null}
                      {wx.background ? (
                        <p>
                          <span className="font-medium text-foreground">背景／經驗：</span>
                          <span className="text-muted-foreground">{wx.background}</span>
                        </p>
                      ) : null}
                      {wx.why_join ? (
                        <p>
                          <span className="font-medium text-foreground">加入動機：</span>
                          <span className="text-muted-foreground">{wx.why_join}</span>
                        </p>
                      ) : null}
                      {wx.value_bring ? (
                        <p>
                          <span className="font-medium text-foreground">可貢獻價值：</span>
                          <span className="text-muted-foreground">{wx.value_bring}</span>
                        </p>
                      ) : null}
                      {wx.portfolio_url ? (
                        <p>
                          <span className="font-medium text-foreground">作品／連結：</span>
                          <span className="break-all text-muted-foreground">{wx.portfolio_url}</span>
                        </p>
                      ) : null}
                      {wx.availability ? (
                        <p>
                          <span className="font-medium text-foreground">可配合時間：</span>
                          <span className="text-muted-foreground">{wx.availability}</span>
                        </p>
                      ) : null}
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground">完整儲存內容（含格式）</p>
                        <p className="mt-1 whitespace-pre-wrap text-muted-foreground">{a.statement}</p>
                      </div>
                      {a.status === "pending" ? (
                        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                          <form action={admitApplicantFormAction} className="w-full sm:w-auto">
                            <input type="hidden" name="application_id" value={a.id} />
                            <input type="hidden" name="desk_id" value={params.id} />
                            <Button type="submit" size="sm" className="min-h-10 w-full sm:w-auto">
                              批准
                            </Button>
                          </form>
                          <form action={rejectApplicantFormAction} className="w-full sm:w-auto">
                            <input type="hidden" name="application_id" value={a.id} />
                            <input type="hidden" name="desk_id" value={params.id} />
                            <Button type="submit" size="sm" variant="outline" className="min-h-10 w-full sm:w-auto">
                              拒絕
                            </Button>
                          </form>
                        </div>
                      ) : null}
                    </CardContent>
                  </Card>
                </li>
              );
            }
          )}
        </ul>
      )}
    </div>
  );
}
