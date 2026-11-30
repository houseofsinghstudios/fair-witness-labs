"use server";

import { redirect } from "next/navigation";
import { site } from "@/lib/site";
import { forms, type FormKey, type FormState } from "./definitions";
import { deliver } from "./deliver";
import { validate } from "./validate";

const MIN_FILL_MS = 2500; // Humans take longer than this; most bots do not.

/** One server action for every form. The form key is bound on the client. */
export async function submitForm(key: FormKey, prev: FormState, formData: FormData): Promise<FormState> {
  const def = forms[key];
  const attempt = (prev?.attempt ?? 0) + 1;

  const values: Record<string, string> = {};
  for (const f of def.fields) {
    const v = formData.get(f.name);
    values[f.name] = typeof v === "string" ? v.trim() : "";
  }

  // Spam traps: a hidden field people never see, and a minimum time on the form.
  const trap = formData.get("website_confirm");
  const started = Number(formData.get("started_at") ?? 0);
  const tooFast = started > 0 && Date.now() - started < MIN_FILL_MS;
  if ((typeof trap === "string" && trap.length > 0) || tooFast) {
    redirect(`/thanks/${key}`); // Quietly accept and drop.
  }

  const errors = validate(def, values);
  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values, attempt };
  }

  const ok = await deliver(def, values);
  if (!ok) {
    return {
      status: "error",
      errors: {},
      values,
      attempt,
      message: `Something went wrong on our side and your request didn't send. Please try again, or email ${site.email}.`,
    };
  }

  redirect(`/thanks/${key}`);
}
