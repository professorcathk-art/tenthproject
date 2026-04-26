import { createClient, createServiceRoleClient } from "@/lib/supabase/server";

export type WebinarTimeslotRow = {
  id: string;
  label: string;
  starts_at: string;
  capacity: number;
  spots_taken: number;
  is_active: boolean;
};

/** Public bookable slots (RLS: future, active, has capacity). */
export async function listPublicWebinarTimeslots(): Promise<WebinarTimeslotRow[]> {
  const sb = await createClient();
  if (!sb) return [];
  const { data, error } = await sb
    .from("tp_webinar_timeslots")
    .select("id, label, starts_at, capacity, spots_taken, is_active")
    .order("starts_at", { ascending: true });
  if (error || !data) return [];
  return data as WebinarTimeslotRow[];
}

/** Admin: all slots including past / full / inactive. */
export async function listAllWebinarTimeslotsAdmin(): Promise<WebinarTimeslotRow[]> {
  const admin = createServiceRoleClient();
  if (!admin) return [];
  const { data, error } = await admin
    .from("tp_webinar_timeslots")
    .select("id, label, starts_at, capacity, spots_taken, is_active")
    .order("starts_at", { ascending: true });
  if (error || !data?.length) return [];
  return data as WebinarTimeslotRow[];
}

export type WebinarRegistrationRow = {
  id: string;
  timeslot_id: string;
  name: string;
  email: string;
  whatsapp: string;
  created_at: string;
  timeslot_label?: string;
};

export async function listAllWebinarRegistrationsAdmin(): Promise<WebinarRegistrationRow[]> {
  const admin = createServiceRoleClient();
  if (!admin) return [];
  const { data: regs, error } = await admin
    .from("tp_webinar_slot_registrations")
    .select("id, timeslot_id, name, email, whatsapp, created_at")
    .order("created_at", { ascending: false });
  if (error || !regs?.length) return [];

  const { data: slots } = await admin.from("tp_webinar_timeslots").select("id, label");
  const labelById = new Map((slots as { id: string; label: string }[] | null)?.map((s) => [s.id, s.label]) ?? []);
  return (regs as WebinarRegistrationRow[]).map((r) => ({
    ...r,
    timeslot_label: labelById.get(r.timeslot_id) ?? r.timeslot_id,
  }));
}
