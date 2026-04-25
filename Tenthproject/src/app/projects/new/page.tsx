import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { hasCompletedWebOnboarding } from "@/lib/onboarding";
import { CreateDeskForm } from "./create-desk-form";

export const metadata = { title: "發佈項目" };

export default async function NewProjectPage({ searchParams }: { searchParams: { error?: string } }) {
  const supabase = await createClient();
  if (!supabase) {
    return (
      <p className="rounded-lg border border-dashed p-6 text-sm text-muted-foreground">
        請設定 Supabase 環境變數後重新整理。
      </p>
    );
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect(`/auth/login?next=${encodeURIComponent("/projects/new")}`);
  }
  const onboarded = await hasCompletedWebOnboarding(supabase, user.id);
  if (!onboarded) {
    redirect(`/onboarding?next=${encodeURIComponent("/projects/new")}`);
  }

  return <CreateDeskForm initialError={searchParams.error} />;
}
