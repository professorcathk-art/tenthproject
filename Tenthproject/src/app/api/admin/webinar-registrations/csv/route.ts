import { NextResponse } from "next/server";
import { createClient, createServiceRoleClient } from "@/lib/supabase/server";
import { isWebinar21dayAdminEmail } from "@/lib/webinar-admin";

export const dynamic = "force-dynamic";

function csvEscape(s: string) {
  const t = s.replace(/"/g, '""');
  return `"${t}"`;
}

export async function GET() {
  const sb = await createClient();
  if (!sb) return NextResponse.json({ error: "db" }, { status: 503 });
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user?.email || !isWebinar21dayAdminEmail(user.email)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  const admin = createServiceRoleClient();
  if (!admin) return NextResponse.json({ error: "service_role" }, { status: 503 });

  const { data: regs, error } = await admin
    .from("tp_webinar_slot_registrations")
    .select("id, timeslot_id, name, email, whatsapp, created_at")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const { data: slots } = await admin.from("tp_webinar_timeslots").select("id, label");
  const labelById = new Map((slots as { id: string; label: string }[] | null)?.map((s) => [s.id, s.label]) ?? []);

  const header = ["id", "timeslot_label", "name", "email", "whatsapp", "created_at"];
  const lines = [header.join(",")];
  for (const r of regs ?? []) {
    const row = r as {
      id: string;
      timeslot_id: string;
      name: string;
      email: string;
      whatsapp: string;
      created_at: string;
    };
    lines.push(
      [
        csvEscape(row.id),
        csvEscape(labelById.get(row.timeslot_id) ?? ""),
        csvEscape(row.name),
        csvEscape(row.email),
        csvEscape(row.whatsapp),
        csvEscape(row.created_at),
      ].join(",")
    );
  }

  const body = "\uFEFF" + lines.join("\n");
  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="webinar-21day-registrations.csv"`,
    },
  });
}
