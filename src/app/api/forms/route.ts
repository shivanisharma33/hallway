const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validates a submission and forwards it to FORM_WEBHOOK_URL. */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ error: "Invalid request." }, { status: 400 });
  const field = (k: string) => String((body as Record<string, unknown>)[k] ?? "").trim().slice(0, 4000);
  const data = { kind: field("kind"), name: field("name"), email: field("email"), message: field("message") };

  if (!EMAIL.test(data.email)) return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  if (data.kind === "contact" && (!data.name || !data.message)) return Response.json({ error: "Add your name and a message." }, { status: 400 });

  const url = process.env.FORM_WEBHOOK_URL;
  if (!url) return Response.json({ error: "Form delivery isn't set up yet. Please try again later." }, { status: 503 });
  const sent = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).catch(() => null);
  if (!sent?.ok) return Response.json({ error: "We couldn't send that. Please try again." }, { status: 502 });
  return Response.json({ ok: true });
}
