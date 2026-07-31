import { NextResponse } from "next/server";

const requiredFields = ["fullName", "email", "phone", "city", "state", "country", "currentOccupation", "professionalBackground", "previousBusinessOwnership", "salesExperience", "preferredBusinessType", "investment", "launchTimeframe", "hoursPerWeek", "mainReason", "referralSource"] as const;

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try { payload = await request.json(); } catch { return NextResponse.json({ error: "The application data was not valid JSON." }, { status: 400 }); }

  if (payload.companyWebsite) return NextResponse.json({ ok: true }, { status: 202 });
  const missing = requiredFields.filter((field) => typeof payload[field] !== "string" || !(payload[field] as string).trim());
  if (missing.length || payload.consent !== true || !Array.isArray(payload.helpWith) || payload.helpWith.length === 0) {
    return NextResponse.json({ error: "Please complete all required application fields." }, { status: 400 });
  }

  const endpoint = process.env.LEAD_WEBHOOK_URL;
  if (!endpoint) return NextResponse.json({ error: "Application delivery is not configured yet. Your information was not sent. Please try again after the site owner connects the lead endpoint." }, { status: 503 });

  const headers: HeadersInit = { "Content-Type": "application/json", "X-Background-Startup-Source": "website-qualification" };
  if (process.env.LEAD_WEBHOOK_SECRET) headers.Authorization = `Bearer ${process.env.LEAD_WEBHOOK_SECRET}`;

  try {
    const response = await fetch(endpoint, { method: "POST", headers, body: JSON.stringify({ ...payload, companyWebsite: undefined, submittedAt: new Date().toISOString(), source: "backgroundstartup.com/apply" }), cache: "no-store" });
    if (!response.ok) return NextResponse.json({ error: "The lead system did not accept your application. Nothing has been confirmed as delivered. Please try again later." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "The lead system could not be reached. Nothing has been confirmed as delivered. Please try again later." }, { status: 502 });
  }
}
