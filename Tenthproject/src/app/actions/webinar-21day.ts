"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient, createServiceRoleClient } from "@/lib/supabase/server";
import { combineE164 } from "@/lib/phone";
import { isWebinar21dayAdminEmail } from "@/lib/webinar-admin";

function emailInvalidMessage(email: string): string | null {
  const e = email.trim();
  if (!e) return "請填寫電郵。";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return "請填寫有效的電郵格式。";
  return null;
}

export type RegisterWebinarResult = { ok: true } | { ok: false; error: string };

export async function registerWebinar21DayAction(formData: FormData): Promise<RegisterWebinarResult> {
  const timeslotId = String(formData.get("timeslot_id") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const cc = String(formData.get("whatsapp_cc") ?? "").trim();
  const local = String(formData.get("whatsapp_local") ?? "").trim();
  const whatsapp = combineE164(cc, local);

  if (!timeslotId) return { ok: false, error: "請選擇時段。" };
  if (!name) return { ok: false, error: "請填寫姓名。" };
  const badEmail = emailInvalidMessage(email);
  if (badEmail) return { ok: false, error: badEmail };
  if (!whatsapp) return { ok: false, error: "請填寫有效的 WhatsApp（含國碼或完整 E.164）。" };

  const sb = await createClient();
  if (!sb) return { ok: false, error: "系統暫時無法連接，請稍後再試。" };

  const { data, error } = await sb.rpc("tp_webinar_try_register", {
    p_timeslot_id: timeslotId,
    p_name: name,
    p_email: email,
    p_whatsapp: whatsapp,
  });

  if (error) {
    return { ok: false, error: error.message || "登記失敗，請稍後再試。" };
  }

  const row = data as { ok?: boolean; error?: string | null } | null;
  if (!row?.ok) {
    return { ok: false, error: row?.error || "登記失敗，請稍後再試。" };
  }

  revalidatePath("/activities");
  revalidatePath("/dashboard/webinar-21day");
  return { ok: true };
}

async function assertAdmin(): Promise<{ ok: true } | { ok: false; error: string }> {
  const sb = await createClient();
  if (!sb) return { ok: false, error: "未設定資料庫。" };
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user?.email || !isWebinar21dayAdminEmail(user.email)) {
    return { ok: false, error: "forbidden" };
  }
  return { ok: true };
}

/** `datetime-local` 無時區；統一視為香港時間（HKT）寫入 UTC。 */
function parseTimeslotStartsAt(raw: string): Date | null {
  const s = raw.trim();
  if (!s) return null;
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s)) {
    return new Date(`${s}:00+08:00`);
  }
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(s)) {
    return new Date(`${s}+08:00`);
  }
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
}

export async function createWebinarTimeslotAction(formData: FormData): Promise<void> {
  const gate = await assertAdmin();
  if (!gate.ok) {
    redirect(`/dashboard/webinar-21day?error=${encodeURIComponent(gate.error === "forbidden" ? "無權限。" : gate.error)}`);
  }

  const label = String(formData.get("label") ?? "").trim();
  const startsAt = String(formData.get("starts_at") ?? "").trim();
  const capacity = Math.max(1, Math.min(10000, parseInt(String(formData.get("capacity") ?? "100"), 10) || 100));

  if (!label || !startsAt) {
    redirect(`/dashboard/webinar-21day?error=${encodeURIComponent("請填寫標籤與日期時間。")}`);
  }
  const d = parseTimeslotStartsAt(startsAt);
  if (!d) redirect(`/dashboard/webinar-21day?error=${encodeURIComponent("日期時間格式無效。")}`);

  const admin = createServiceRoleClient();
  if (!admin) redirect(`/dashboard/webinar-21day?error=${encodeURIComponent("需要 service role 以管理時段。")}`);

  const { error } = await admin.from("tp_webinar_timeslots").insert({
    label,
    starts_at: d.toISOString(),
    capacity,
    is_active: true,
  });
  if (error) redirect(`/dashboard/webinar-21day?error=${encodeURIComponent(error.message)}`);

  revalidatePath("/activities");
  revalidatePath("/dashboard/webinar-21day");
  redirect("/dashboard/webinar-21day?created=1");
}

export async function setWebinarTimeslotActiveAction(formData: FormData): Promise<void> {
  const gate = await assertAdmin();
  if (!gate.ok) redirect(`/dashboard/webinar-21day?error=${encodeURIComponent("無權限。")}`);

  const id = String(formData.get("id") ?? "").trim();
  const isActive = String(formData.get("is_active") ?? "") === "true";
  if (!id) redirect(`/dashboard/webinar-21day?error=${encodeURIComponent("缺少時段 ID。")}`);

  const admin = createServiceRoleClient();
  if (!admin) redirect(`/dashboard/webinar-21day?error=${encodeURIComponent("需要 service role。")}`);
  const { error } = await admin.from("tp_webinar_timeslots").update({ is_active: isActive }).eq("id", id);
  if (error) redirect(`/dashboard/webinar-21day?error=${encodeURIComponent(error.message)}`);

  revalidatePath("/activities");
  revalidatePath("/dashboard/webinar-21day");
  redirect("/dashboard/webinar-21day?updated=1");
}

export async function deleteWebinarTimeslotAction(formData: FormData): Promise<void> {
  const gate = await assertAdmin();
  if (!gate.ok) redirect(`/dashboard/webinar-21day?error=${encodeURIComponent("無權限。")}`);

  const id = String(formData.get("id") ?? "").trim();
  if (!id) redirect(`/dashboard/webinar-21day?error=${encodeURIComponent("缺少時段 ID。")}`);

  const admin = createServiceRoleClient();
  if (!admin) redirect(`/dashboard/webinar-21day?error=${encodeURIComponent("需要 service role。")}`);
  const { error } = await admin.from("tp_webinar_timeslots").delete().eq("id", id);
  if (error) redirect(`/dashboard/webinar-21day?error=${encodeURIComponent(error.message)}`);

  revalidatePath("/activities");
  revalidatePath("/dashboard/webinar-21day");
  redirect("/dashboard/webinar-21day?deleted=1");
}
