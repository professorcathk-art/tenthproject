import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { deskSlug, getDeskBySlug } from "@/lib/data/desks";
import { hasCompletedWebOnboarding } from "@/lib/onboarding";
import { ApplyDeskForm } from "./apply-desk-form";

type Props = { params: { slug: string }; searchParams: { error?: string } };

export default async function ApplyPage({ params, searchParams }: Props) {
  const supabase = await createClient();
  if (!supabase) notFound();
  const desk = await getDeskBySlug(supabase, params.slug);
  if (!desk) notFound();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect(`/auth/login?next=${encodeURIComponent(`/projects/${params.slug}/apply`)}`);
  }
  if (desk.founder_id === user.id) {
    redirect(`/projects/${params.slug}?error=${encodeURIComponent("你為此項目之創辦人，無需申請加入。")}`);
  }
  const onboarded = await hasCompletedWebOnboarding(supabase, user.id);
  if (!onboarded) {
    redirect(`/onboarding?next=${encodeURIComponent(`/projects/${params.slug}/apply`)}`);
  }

  const { data: roles } = await supabase.from("desk_roles").select("id, title").eq("desk_id", desk.id);
  const slug = deskSlug(desk);

  return (
    <ApplyDeskForm
      deskName={desk.name}
      deskId={desk.id}
      slug={slug}
      roles={(roles || []) as { id: string; title: string }[]}
      initialError={searchParams.error}
    />
  );
}
