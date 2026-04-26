"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { INDUSTRY_OPTIONS, STAGE_OPTIONS } from "@/lib/field-options";
import { slugify } from "@/lib/utils";

function industryLabel(value: string): string {
  return INDUSTRY_OPTIONS.find((o) => o.value === value)?.label ?? value;
}

function stageLabel(value: string): string {
  return STAGE_OPTIONS.find((o) => o.value === value)?.label ?? value;
}

function combineE164(country: string, local: string): string | null {
  const trimmed = local.replace(/\s/g, "");
  if (!trimmed) return null;
  if (country === "other") {
    if (!/^\+\d{8,16}$/.test(trimmed)) return null;
    return trimmed;
  }
  const digits = trimmed.replace(/\D/g, "").replace(/^0+/, "");
  if (digits.length < 6 || digits.length > 15) return null;
  return `${country}${digits}`;
}

function parseRoleNeedsJson(raw: string): { ok: true; summary: string } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw || "[]");
  } catch {
    return { ok: false, error: "需要的角色資料格式錯誤。" };
  }
  if (!Array.isArray(parsed) || parsed.length === 0) {
    return { ok: false, error: "請至少填寫一組「角色名稱」與「人數」。" };
  }
  const parts: string[] = [];
  for (const row of parsed) {
    if (!row || typeof row !== "object") continue;
    const title = String((row as { title?: string }).title ?? "").trim();
    const count = Number((row as { count?: number }).count);
    if (!title || !Number.isFinite(count) || count < 1 || count > 999) {
      return { ok: false, error: "每個角色需填寫名稱，且人數為 1–999 的整數。" };
    }
    parts.push(`${title}×${count}`);
  }
  if (parts.length === 0) return { ok: false, error: "請至少填寫一組「角色名稱」與「人數」。" };
  return { ok: true, summary: parts.join("；") };
}

export async function createDeskAction(formData: FormData) {
  const supabase = await createClient();
  if (!supabase) redirect(`/projects/new?error=${encodeURIComponent("缺少 Supabase 環境變數。")}`);
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(`/auth/login?next=/projects/new`);

  const title = String(formData.get("title") ?? "").trim();
  const listingKind = String(formData.get("listing_kind") ?? "project");
  const listingFormat = String(formData.get("listing_format") ?? "").trim();
  const pitch = String(formData.get("pitch") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const stageKey = String(formData.get("stage") ?? "").trim();
  const industryKey = String(formData.get("industry") ?? "").trim();
  const expectations = String(formData.get("expectations") ?? "").trim();
  const meetingMode = String(formData.get("meeting_mode") ?? "").trim();
  const founderCc = String(formData.get("founder_whatsapp_cc") ?? "").trim();
  const founderLocal = String(formData.get("founder_whatsapp_local") ?? "").trim();
  const deckUrl = String(formData.get("deck_url") ?? "").trim();
  const visibility = String(formData.get("visibility") ?? "").trim();
  const deadline = String(formData.get("deadline") ?? "").trim();
  const roleNeedsRaw = String(formData.get("role_needs_json") ?? "").trim();

  const fail = (msg: string) => redirect(`/projects/new?error=${encodeURIComponent(msg)}`);

  if (!title || !listingFormat || !pitch || !description || !expectations) {
    return fail("請填寫標題、招募性質、簡介、完整描述與期望合作／找人方式。");
  }
  if (!stageKey || !industryKey) return fail("請選擇階段與行業。");
  if (!meetingMode || !["online", "hybrid", "physical"].includes(meetingMode)) return fail("請選擇聚會／面談形式。");
  if (!visibility || !["public", "unlisted", "invite_only"].includes(visibility)) return fail("請選擇列表可見度。");
  if (!deadline) return fail("請選擇招募／合作截止日期。");
  if (!deckUrl || !/^https?:\/\/.+/i.test(deckUrl)) return fail("請填寫有效的簡報或參考連結（需以 http(s):// 開頭）。");

  const founderWhatsapp = combineE164(founderCc, founderLocal);
  if (!founderWhatsapp) return fail("請填寫有效的 WhatsApp 國碼與號碼（僅供平台管理員必要聯絡，不會公開顯示）。");

  const rolesParsed = parseRoleNeedsJson(roleNeedsRaw);
  if (!rolesParsed.ok) return fail(rolesParsed.error);

  const industries = [industryLabel(industryKey)];
  const stage = stageLabel(stageKey);

  const base = slugify(title);
  const websiteSlug = `${base}-${user.id.slice(0, 8)}`;

  const row: Record<string, unknown> = {
    founder_id: user.id,
    name: title,
    pitch,
    industries,
    region: "HK",
    languages: [] as string[],
    description,
    funding_needs: deckUrl,
    expectations,
    status: "recruiting",
    member_limit: 6,
    public_link_slug: websiteSlug,
  };

  const extended: Record<string, unknown> = {
    website_slug: websiteSlug,
    listing_kind: listingKind === "roadshow" ? "roadshow" : "project",
    listing_format: listingFormat,
    listing_stage: stage,
    location_mode: meetingMode,
    founder_whatsapp: founderWhatsapp,
    deck_url: deckUrl,
    listing_visibility: visibility,
    target_date: deadline,
    role_types_summary: rolesParsed.summary,
  };

  const ins = await supabase.from("desks").insert(row).select("id, public_link_slug").single();
  const { data, error } = ins;
  if (!error) {
    const { error: e2 } = await supabase.from("desks").update(extended).eq("id", data!.id);
    if (e2) console.warn("desk extended fields skipped:", e2.message);
  }
  if (error) {
    console.error(error);
    return fail(error.message);
  }
  revalidatePath("/projects");
  const slug = (data?.public_link_slug || data?.id) as string;
  redirect(`/projects/published?slug=${encodeURIComponent(slug)}`);
}

export async function applyToDeskAction(formData: FormData) {
  const returnSlug = String(formData.get("return_slug") ?? "").trim();

  const supabase = await createClient();
  if (!supabase) redirect(`/projects/${returnSlug}/apply?error=${encodeURIComponent("缺少 Supabase 環境變數。")}`);
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(`/auth/login?next=${encodeURIComponent(`/projects/${returnSlug}/apply`)}`);

  const deskId = String(formData.get("desk_id") ?? "");
  const selectedRole = String(formData.get("selected_role") ?? "").trim();
  const founderMessage = String(formData.get("founder_message") ?? "").trim();
  const statement = String(formData.get("statement") ?? "").trim();
  const applicantCc = String(formData.get("applicant_whatsapp_cc") ?? "").trim();
  const applicantLocal = String(formData.get("applicant_whatsapp_local") ?? "").trim();
  const background = String(formData.get("background") ?? "").trim();
  const whyJoin = String(formData.get("why_join") ?? "").trim();
  const valueBring = String(formData.get("value_bring") ?? "").trim();
  const portfolioUrl = String(formData.get("portfolio_url") ?? "").trim();
  const availability = String(formData.get("availability") ?? "").trim();

  const fail = (msg: string) => redirect(`/projects/${returnSlug}/apply?error=${encodeURIComponent(msg)}`);

  if (!deskId || !selectedRole) return fail("請選擇申請角色。");

  const { data: deskRow } = await supabase.from("desks").select("founder_id").eq("id", deskId).maybeSingle();
  if (!deskRow) return fail("找不到此項目。");
  if (deskRow.founder_id === user.id) return fail("你為此項目之創辦人，無需申請加入。");
  if (!founderMessage || founderMessage.length < 10) return fail("請填寫給創辦人的留言（至少 10 字）。");
  if (!statement || statement.length < 10) return fail("請填寫自我介紹與動機（至少 10 字）。");
  if (!background || !whyJoin || !valueBring || !availability) return fail("請完整填寫背景、動機、可貢獻價值與可配合時間。");
  if (!portfolioUrl) return fail("請填寫作品、LinkedIn 或網站連結（若無可填「無」）。");

  const whatsapp = combineE164(applicantCc, applicantLocal);
  if (!whatsapp) return fail("請填寫有效的聯絡 WhatsApp（國碼＋號碼）。");

  const fullStatement = `【給創辦人的留言】\n${founderMessage}\n\n【自我介紹與動機】\n${statement}`;

  const extra = {
    whatsapp,
    background,
    why_join: whyJoin,
    value_bring: valueBring,
    portfolio_url: portfolioUrl,
    availability,
    founder_message: founderMessage,
  };

  const payload: Record<string, unknown> = {
    desk_id: deskId,
    applicant_id: user.id,
    selected_role: selectedRole,
    statement: fullStatement,
    status: "pending",
    web_extra: extra,
  };

  const { data: existing } = await supabase
    .from("desk_applications")
    .select("id, status")
    .eq("desk_id", deskId)
    .eq("applicant_id", user.id)
    .maybeSingle();

  const reopenable = new Set(["pending", "rejected", "declined"]);
  if (existing?.status && !reopenable.has(existing.status)) {
    return fail("你已加入此項目或申請正在處理中，無法再次提交。");
  }

  let submitErr: string | null = null;
  if (existing) {
    const { error } = await supabase
      .from("desk_applications")
      .update({
        selected_role: selectedRole,
        statement: fullStatement,
        status: "pending",
        web_extra: extra,
      })
      .eq("id", existing.id);
    submitErr = error?.message ?? null;
  } else {
    const { error } = await supabase.from("desk_applications").insert(payload);
    submitErr = error?.message ?? null;
  }

  if (submitErr) {
    console.error(submitErr);
    return fail(submitErr);
  }
  revalidatePath("/projects");
  revalidatePath("/dashboard/applications");
  redirect(`/projects/${returnSlug}/applied`);
}
