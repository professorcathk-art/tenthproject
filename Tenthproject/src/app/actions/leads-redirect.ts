"use server";

import { redirect } from "next/navigation";
import { submitConsultingLead, submitContactInquiry, submitEventRegistration, submitInvestorLead, submitWebinarInterest } from "@/app/actions/leads";

export async function submitConsultingLeadAction(formData: FormData) {
  const r = await submitConsultingLead(formData);
  if (!r.ok) redirect(`/consulting/book?error=${encodeURIComponent(r.error)}`);
  redirect("/consulting/book/sent");
}

export async function submitInvestorLeadAction(formData: FormData) {
  const r = await submitInvestorLead(formData);
  if (!r.ok) redirect(`/investors?error=${encodeURIComponent(r.error)}`);
  redirect("/investors/sent");
}

export async function submitEventRegistrationAction(formData: FormData) {
  const slug = String(formData.get("event_slug") ?? "").trim();
  const r = await submitEventRegistration(formData);
  if (!r.ok) {
    redirect(slug ? `/events/${slug}/register?error=${encodeURIComponent(r.error)}` : `/events?error=${encodeURIComponent(r.error)}`);
  }
  redirect(slug ? `/events/${slug}/register/sent` : "/events");
}

export async function submitWebinarInterestAction(formData: FormData) {
  const r = await submitWebinarInterest(formData);
  if (!r.ok) redirect(`/events/webinar-register?error=${encodeURIComponent(r.error)}`);
  redirect("/events/webinar-register/sent");
}

export async function submitContactInquiryAction(formData: FormData) {
  const r = await submitContactInquiry(formData);
  if (!r.ok) redirect(`/contact?error=${encodeURIComponent(r.error)}`);
  redirect("/contact/sent");
}
