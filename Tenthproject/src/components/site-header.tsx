import { createClient } from "@/lib/supabase/server";
import { SiteHeaderClient } from "@/components/site-header-client";

/** Server-read session for correct first paint; client subscribes to auth changes after login/logout. */
export async function SiteHeader() {
  const sb = await createClient();
  let initialUser = null;
  if (sb) {
    const {
      data: { user },
    } = await sb.auth.getUser();
    initialUser = user;
  }
  return <SiteHeaderClient initialUser={initialUser} />;
}
