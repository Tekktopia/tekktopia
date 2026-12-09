// Website enquiries (tekktopia.com's contact page, and Apex POB's demo and contact forms on
// apex.tekktopia.com) become leads in Tekktopia's own TopiaDesk workspace. A TopiaDesk trigger
// then emails support@tekktopia.com for each new lead, so nothing depends on a third-party form
// service any more (the old Formspree form went to an account nobody here could see).
//
// Uses the same Vercel settings as /api/subscribe: TOPIADESK_API_URL, TOPIADESK_API_KEY.
// The lead source code must exist in TopiaDesk (CRM ▸ Lead Sources): WEB, the built-in "Web" source.

import { NextResponse } from "next/server";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LEAD_SOURCE = "WEB";

/** Sites allowed to post here from the browser. */
const ORIGINS = new Set([
  "https://www.tekktopia.com",
  "https://tekktopia.com",
  "https://apex.tekktopia.com",
  "http://localhost:5185",
  "http://localhost:5187",
]);

/** Where an enquiry came from, as shown on the lead in TopiaDesk. */
const FORMS: Record<string, string> = {
  "tekktopia-contact": "tekktopia.com contact form",
  "apex-demo": "Apex POB demo request",
  "apex-contact": "Apex POB enquiry",
};

function cors(req: Request): Record<string, string> {
  const origin = req.headers.get("origin") ?? "";
  return ORIGINS.has(origin)
    ? { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", Vary: "Origin" }
    : {};
}

const clean = (v: unknown, max = 200) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);

export function OPTIONS(req: Request) {
  return new NextResponse(null, { status: 204, headers: cors(req) });
}

export async function POST(req: Request) {
  const headers = cors(req);
  const reply = (body: object, status = 200) => NextResponse.json(body, { status, headers });

  const api = process.env.TOPIADESK_API_URL;
  const key = process.env.TOPIADESK_API_KEY;
  if (!api || !key) return reply({ error: "Sending isn't available right now." }, 503);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return reply({ error: "Something went wrong. Please try again." }, 400);
  }
  if (clean(body.website)) return reply({ ok: true }); // hidden field; only bots fill it

  const name = clean(body.name, 120);
  const email = clean(body.email, 200).toLowerCase();
  const form = FORMS[clean(body.form, 40)] ?? "Website enquiry";
  if (!name) return reply({ error: "Please enter your name." }, 400);
  if (!EMAIL.test(email)) return reply({ error: "Please enter a valid email address." }, 400);

  const [first, ...rest] = name.split(" ");
  const details = [
    ["Form", form],
    ["Service", clean(body.service, 120)],
    ["Number of sites", clean(body.sites, 40)],
    ["People on site", clean(body.headcount, 40)],
    ["Page", clean(req.headers.get("referer"), 300)],
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  const message = String(body.message ?? "").trim().slice(0, 5000);

  try {
    const res = await fetch(`${api}/crm/leads`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        source: LEAD_SOURCE,
        sourceCampaign: form,
        firstName: first,
        lastName: rest.join(" ") || "-",
        email,
        phone: clean(body.phone, 40) || undefined,
        companyName: clean(body.company, 160) || undefined,
        status: "NEW",
        qualificationNotes: [details, message && `Message:\n${message}`].filter(Boolean).join("\n\n"),
      }),
    });
    if (!res.ok) {
      console.error("TopiaDesk lead create failed", res.status, await res.text());
      return reply({ error: "Something went wrong. Please try again, or email support@tekktopia.com." }, 502);
    }
    return reply({ ok: true });
  } catch (e) {
    console.error("TopiaDesk unreachable", e);
    return reply({ error: "Something went wrong. Please try again, or email support@tekktopia.com." }, 502);
  }
}
