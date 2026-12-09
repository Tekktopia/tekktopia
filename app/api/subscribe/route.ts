// Newsletter sign-up from the footer. Adds the person as a contact in
// Tekktopia's own TopiaDesk workspace, under the "Tekktopia Newsletter"
// account, so an email campaign there can target everyone who signed up.
// Unsubscribes are handled by TopiaDesk's campaign suppressions.
//
// The TopiaDesk API key lives only in Vercel's environment (never in the
// page), which is why this runs on the server.
//   TOPIADESK_API_URL      e.g. https://tekktopia-api.topiadesk.com
//   TOPIADESK_API_KEY      key created in TopiaDesk (Profile → API keys)
//   TOPIADESK_NEWSLETTER_ACCOUNT_ID   the "Tekktopia Newsletter" account

import { NextResponse } from "next/server";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** "jane.doe@x.com" → "Jane". The list has no name field, so this is a friendly guess. */
function firstNameFrom(email: string) {
  const word = email.split("@")[0].split(/[._+-]/)[0].replace(/[^a-zA-Z]/g, "");
  return word ? word[0].toUpperCase() + word.slice(1).toLowerCase() : "Subscriber";
}

export async function POST(req: Request) {
  const api = process.env.TOPIADESK_API_URL;
  const key = process.env.TOPIADESK_API_KEY;
  const accountId = process.env.TOPIADESK_NEWSLETTER_ACCOUNT_ID;
  if (!api || !key || !accountId) {
    return NextResponse.json({ error: "Sign-up isn't available right now." }, { status: 503 });
  }

  let email = "";
  let trap = "";
  try {
    const body = await req.json();
    email = String(body?.email ?? "").trim().toLowerCase();
    trap = String(body?.company ?? ""); // hidden field; only bots fill it
  } catch {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (trap) return NextResponse.json({ ok: true });
  if (!EMAIL.test(email) || email.length > 200) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const headers = { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
  try {
    // Already on the list: say yes without adding a duplicate.
    const found = await fetch(
      `${api}/crm/contacts?accountId=${accountId}&q=${encodeURIComponent(email)}&take=5`,
      { headers, cache: "no-store" },
    );
    if (found.ok) {
      const rows = (await found.json()) as { email?: string | null }[];
      if (Array.isArray(rows) && rows.some((r) => r.email?.toLowerCase() === email)) {
        return NextResponse.json({ ok: true });
      }
    }

    const created = await fetch(`${api}/crm/contacts`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        accountId,
        firstName: firstNameFrom(email),
        lastName: "Subscriber",
        email,
        title: "Newsletter subscriber (tekktopia.com)",
      }),
    });
    if (!created.ok) {
      console.error("TopiaDesk contact create failed", created.status, await created.text());
      return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("TopiaDesk unreachable", e);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 502 });
  }
}
