"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function safeInternalPath(raw: string): string {
  const n = (raw || "/dashboard").trim();
  if (!n.startsWith("/") || n.startsWith("//")) return "/dashboard";
  if (n.startsWith("/onboarding")) return "/dashboard";
  return n;
}

export async function completeWebOnboardingAction(formData: FormData) {
  const next = safeInternalPath(String(formData.get("next") ?? "/dashboard"));
  const supabase = await createClient();
  if (!supabase) redirect(`/onboarding?error=${encodeURIComponent("缺少 Supabase 設定。")}&next=${encodeURIComponent(next)}`);
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(`/auth/login?next=${encodeURIComponent("/onboarding?next=" + encodeURIComponent(next))}`);

  const primary_role = String(formData.get("primary_role") ?? "").trim();
  const affiliation = String(formData.get("affiliation") ?? "").trim();
  const bio = String(formData.get("bio") ?? "").trim();
  const intent = String(formData.get("intent") ?? "").trim();

  if (!primary_role || !bio || !intent) {
    redirect(`/onboarding?error=${encodeURIComponent("請完成所有必填欄位。")}&next=${encodeURIComponent(next)}`);
  }

  const row = {
    user_id: user.id,
    primary_role,
    affiliation: affiliation || "—",
    bio,
    intent,
    updated_at: new Date().toISOString(),
  };

  const { error } = await supabase.from("tp_web_onboarding").upsert(row, { onConflict: "user_id" });
  if (error) {
    console.error(error);
    redirect(`/onboarding?error=${encodeURIComponent(error.message)}&next=${encodeURIComponent(next)}`);
  }
  redirect(next.startsWith("/") ? next : "/dashboard");
}
