import { createClient } from "@/lib/supabase/server";
import { fetchFounderMap, listPublicDesks } from "@/lib/data/desks";
import { ProjectsExplorer } from "./projects-explorer";

export const metadata = { title: "探索項目" };

export default async function ProjectsPage() {
  const supabase = await createClient();
  if (!supabase) {
    return (
      <p className="rounded-lg border border-dashed p-6 text-sm text-muted-foreground">
        請設定 <code className="rounded bg-muted px-1">NEXT_PUBLIC_SUPABASE_URL</code> 與{" "}
        <code className="rounded bg-muted px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> 後重新整理。
      </p>
    );
  }
  const desks = await listPublicDesks(supabase);
  const founderIds = desks.map((d) => d.founder_id);
  const founderMap = await fetchFounderMap(supabase, founderIds);

  return <ProjectsExplorer desks={desks} founderMap={founderMap} />;
}
