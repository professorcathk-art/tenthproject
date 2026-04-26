/** Map Supabase Auth English messages to concise Traditional Chinese for login UI. */
export function mapAuthErrorMessage(raw: string): string {
  const m = raw.trim();
  const lower = m.toLowerCase();
  if (lower.includes("invalid login credentials")) return "電郵或密碼不正確，請再試一次。";
  if (lower.includes("email not confirmed")) return "請先到信箱完成電郵驗證後再登入。";
  if (lower.includes("too many requests")) return "嘗試次數過多，請稍後再試。";
  if (lower.includes("user not found")) return "找不到此帳戶，請確認電郵是否正確。";
  if (lower.includes("network")) return "網絡連線異常，請檢查網絡後再試。";
  return m;
}
