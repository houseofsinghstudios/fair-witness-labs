import "server-only";
import type { FormDef } from "./definitions";

/**
 * Sends a form submission to the team inbox.
 * Uses the Resend email API (free tier) with a plain fetch call, so no extra package.
 * Without RESEND_API_KEY: development prints to the terminal; production reports failure
 * so the visitor sees the "email us instead" message rather than losing their request silently.
 */
export async function deliver(def: FormDef, values: Record<string, string>): Promise<boolean> {
  const lines = def.fields.map((f) => {
    const raw = values[f.name] ?? "";
    const shown = f.options?.find((o) => o.value === raw)?.label ?? (f.type === "checkbox" ? (raw ? "Yes" : "No") : raw);
    return `${f.label}\n${shown || "(blank)"}\n`;
  });
  const text = `${def.subject}\nReceived ${new Date().toISOString()}\n\n${lines.join("\n")}`;
  const subject = `${def.subject}: ${values.store || values.agency || values.name || "website"}`;

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV !== "production" || process.env.FORMS_DRY_RUN === "1") {
      console.info(`[forms] ${subject}\n${text}`);
      return true;
    }
    console.error("[forms] RESEND_API_KEY is not set; submission not delivered.");
    return false;
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.FORM_FROM_EMAIL ?? "Fair Witness Labs <forms@fairwitnesslabs.com>",
        to: [process.env.FORM_TO_EMAIL ?? "hello@fairwitnesslabs.com"],
        reply_to: values.email || undefined,
        subject,
        text,
      }),
      cache: "no-store",
    });
    if (!res.ok) console.error("[forms] Resend error", res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error("[forms] delivery failed", err);
    return false;
  }
}
