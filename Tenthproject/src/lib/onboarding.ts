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
    return false;
  }
  return !!data?.user_id;
}
