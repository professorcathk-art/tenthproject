import type { SupabaseClient } from "@supabase/supabase-js";

/** Returns true if user has completed the web onboarding survey (row exists). */
export async function hasCompletedWebOnboarding(
  supabase: SupabaseClient,
  userId: string
): Promise<boolean> {
  const { data, error } = await supabase
    .from("tp_web_onboarding")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) {
    console.warn("hasCompletedWebOnboarding:", error.message);
    // 未執行 migration 時勿鎖死全站；有表但查詢失敗時仍要求完成問卷
    if (
      error.message?.includes("does not exist") ||
      error.message?.includes("Could not find the table") ||
      (error as { code?: string }).code === "42P01"
    ) {
      return true;
    }
    return false;
  }
  return !!data?.user_id;
}
