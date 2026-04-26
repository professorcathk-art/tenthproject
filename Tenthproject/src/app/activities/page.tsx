import { listPublicWebinarTimeslots } from "@/lib/data/webinar-timeslots";
import { ActivitiesLanding } from "@/components/activities/activities-landing";

export default async function ActivitiesPage() {
  const slots = await listPublicWebinarTimeslots();
  return <ActivitiesLanding timeslots={slots} />;
}
