import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/form-schema";

/**
 * Forwards a validated lead to Formspree or Web3Forms. The endpoint and key
 * live in server-only env vars (FORM_ENDPOINT, FORM_ACCESS_KEY) — see
 * .env.example — so neither ever reaches the client bundle. Until they're
 * set: dev logs and returns success so the form is testable end to end;
 * prod returns 503 rather than silently swallowing real leads.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation", issues: parsed.error.flatten() },
      { status: 422 },
    );
  }

  const { name, contact, project, category, company } = parsed.data;

  // Honeypot tripped: report success without forwarding, so the bot learns nothing.
  if (company) {
    return NextResponse.json({ ok: true });
  }

  const endpoint = process.env.FORM_ENDPOINT;
  const accessKey = process.env.FORM_ACCESS_KEY;

  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[lead:dev] FORM_ENDPOINT not set — logging instead of forwarding:", {
        name,
        contact,
        category,
        project,
      });
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("Lead submitted but FORM_ENDPOINT is not configured.");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    const forward = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...(accessKey ? { access_key: accessKey } : {}),
        name,
        contact,
        category,
        message: project,
      }),
    });

    if (!forward.ok) {
      return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "network" }, { status: 502 });
  }
}
