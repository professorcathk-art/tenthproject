/** Shared Traditional Chinese options for project forms */

export const LISTING_KIND_OPTIONS = [
  { value: "project", label: "項目招募" },
  { value: "roadshow", label: "路演／展示" },
] as const;

/** 招募性質（與線上／實體面談形式不同） */
export const LISTING_FORMAT_OPTIONS = [
  { value: "startup", label: "創業項目（找合夥、團隊或資源）" },
  { value: "interest_group", label: "興趣／學習小組" },
  { value: "business_transfer", label: "生意轉讓" },
  { value: "resource_partner", label: "資源整合／策略合作" },
  { value: "hiring", label: "徵才／外包需求" },
  { value: "community", label: "社群／活動召集" },
  { value: "research", label: "研究／ side project" },
  { value: "other", label: "其他（於完整描述中說明）" },
] as const;

export const STAGE_OPTIONS = [
  { value: "idea", label: "構思／概念驗證" },
  { value: "mvp", label: "MVP 開發中" },
  { value: "early_revenue", label: "已有早期收入" },
  { value: "growth", label: "成長／擴張期" },
  { value: "mature", label: "成熟／穩定盈利" },
  { value: "pivot", label: "轉型中" },
  { value: "other", label: "其他" },
] as const;

export const INDUSTRY_OPTIONS = [
  { value: "fintech", label: "金融科技" },
  { value: "saas", label: "SaaS／企業軟體" },
  { value: "ecommerce", label: "電商／零售" },
  { value: "health", label: "醫療健康" },
  { value: "education", label: "教育" },
  { value: "logistics", label: "物流／供應鏈" },
  { value: "prop", label: "房地產／物業" },
  { value: "media", label: "媒體／內容" },
  { value: "ai_data", label: "AI／數據" },
  { value: "consumer", label: "消費品牌" },
  { value: "social", label: "社會企業／非牟利" },
  { value: "hardware", label: "製造／硬體" },
  { value: "professional", label: "專業服務（法律、諮詢等）" },
  { value: "other", label: "其他" },
] as const;

/** 聚會／面談形式（原 location_mode） */
export const MEETING_MODE_OPTIONS = [
  { value: "online", label: "線上為主" },
  { value: "hybrid", label: "混合（線上＋線下）" },
  { value: "physical", label: "實體為主" },
] as const;

/** 誰能在平台上找到此列表 */
export const VISIBILITY_OPTIONS = [
  {
    value: "public",
    label: "公開列表",
    hint: "任何訪客可在「瀏覽項目」看到你的標題與簡介（建議多數招募使用）",
  },
  {
    value: "unlisted",
    label: "僅連結可見",
    hint: "不出現在公開列表；只有取得連結的人能開啟頁面（適合精準邀請）",
  },
  {
    value: "invite_only",
    label: "不公開招募",
    hint: "僅限你主動邀請的帳戶可查看細節；頁面不對外廣播（高敏感項目）",
  },
] as const;

export function listingFormatLabel(value: string | null | undefined): string {
  if (!value) return "";
  return LISTING_FORMAT_OPTIONS.find((o) => o.value === value)?.label ?? value;
}

export function meetingModeLabel(value: string | null | undefined): string {
  if (!value) return "";
  return MEETING_MODE_OPTIONS.find((o) => o.value === value)?.label ?? value;
}

export function visibilityLabel(value: string | null | undefined): string {
  if (!value) return "";
  return VISIBILITY_OPTIONS.find((o) => o.value === value)?.label ?? value;
}

export const PHONE_COUNTRY_OPTIONS = [
  { value: "+852", label: "香港 +852" },
  { value: "+86", label: "中國 +86" },
  { value: "+886", label: "台灣 +886" },
  { value: "+65", label: "新加坡 +65" },
  { value: "+1", label: "美國／加拿大 +1" },
  { value: "+44", label: "英國 +44" },
  { value: "+61", label: "澳洲 +61" },
  { value: "+81", label: "日本 +81" },
  { value: "+82", label: "韓國 +82" },
  { value: "+33", label: "法國 +33" },
  { value: "+49", label: "德國 +49" },
  { value: "other", label: "其他（請於號碼欄填寫完整 E.164，如 +9715…）" },
] as const;

export const ONBOARDING_ROLE_OPTIONS = [
  { value: "founder", label: "創辦人／共同創辦人" },
  { value: "investor", label: "投資人／家族辦公室" },
  { value: "operator", label: "營運／產品／工程" },
  { value: "freelance", label: "自由工作者／顧問" },
  { value: "student", label: "學生" },
  { value: "corporate", label: "企業／機構代表" },
  { value: "other", label: "其他" },
] as const;
