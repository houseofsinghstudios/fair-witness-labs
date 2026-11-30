import type { FormDef } from "./definitions";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// A host with at least one dot, optional scheme and path. Kept loose on purpose.
const URL_RE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(:\d+)?(\/\S*)?$/i;

/** Validates submitted values against a form definition. Returns field errors (empty if valid). */
export function validate(def: FormDef, values: Record<string, string>) {
  const errors: Record<string, string> = {};
  for (const f of def.fields) {
    const v = (values[f.name] ?? "").trim();
    if (f.required && !v) {
      errors[f.name] = f.requiredMessage ?? `Fill in ${f.label.toLowerCase()}.`;
      continue;
    }
    if (!v) continue;
    if (f.maxLength && v.length > f.maxLength) {
      errors[f.name] = `Please keep this under ${f.maxLength} characters.`;
    } else if (f.type === "email" && !EMAIL_RE.test(v)) {
      errors[f.name] = "Check your email address. It should look like name@yourstore.com.";
    } else if (f.type === "url" && !URL_RE.test(v)) {
      errors[f.name] = "That doesn't look like a web address. Try something like yourstore.com.";
    } else if ((f.type === "select" || f.type === "radio") && f.options && !f.options.some((o) => o.value === v)) {
      errors[f.name] = "Choose one of the options.";
    }
  }
  return errors;
}
