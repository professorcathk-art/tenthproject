/** Comma-separated admin emails for 《21天》分享會後台（僅 server 讀取） */
export function isWebinar21dayAdminEmail(email: string | undefined | null): boolean {
  const raw = process.env.WEBINAR_21DAY_ADMIN_EMAILS?.trim();
  if (!email || !raw) return false;
  const e = email.trim().toLowerCase();
  return raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
    .includes(e);
}
