"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { submitForm } from "@/lib/forms/actions";
import { forms, initialFormState, type FieldDef, type FormKey } from "@/lib/forms/definitions";

type Props = {
  formKey: FormKey;
  /** Values to start with, for example a topic picked from a link. */
  initialValues?: Record<string, string>;
  /** Short text shown just above the submit button. */
  beforeSubmit?: React.ReactNode;
  /** Small print under the submit button. */
  afterSubmit?: React.ReactNode;
};

/**
 * Client component: renders any form from its definition and handles errors accessibly.
 * Works without JavaScript too (plain POST to the server action), with JavaScript it adds
 * the pending state and moves focus to the error summary.
 */
export function SiteForm({ formKey, initialValues = {}, beforeSubmit, afterSubmit }: Props) {
  const def = forms[formKey];
  const action = submitForm.bind(null, formKey);
  const [state, formAction, pending] = useActionState(action, initialFormState);
  const summaryRef = useRef<HTMLDivElement>(null);
  const [startedAt, setStartedAt] = useState("0");
  const values = state.attempt > 0 ? state.values : initialValues;
  const [live, setLive] = useState<Record<string, string>>(values);

  useEffect(() => {
    setStartedAt(String(Date.now()));
  }, []);

  useEffect(() => {
    if (state.attempt > 0) {
      setLive(state.values);
      if (state.status === "error") summaryRef.current?.focus();
    }
  }, [state]);

  const errorEntries = def.fields.filter((f) => state.errors[f.name]);
  const hasErrors = state.status === "error";

  return (
    <form action={formAction} className="form" noValidate key={state.attempt}>
      {hasErrors ? (
        <div className="error-summary" ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby={`${formKey}-errors`}>
          <h2 id={`${formKey}-errors`}>
            {state.message ? "Your request didn't send" : "Please check the highlighted answers"}
          </h2>
          {state.message ? <p style={{ margin: 0 }}>{state.message}</p> : null}
          {errorEntries.length > 0 ? (
            <ul>
              {errorEntries.map((f) => (
                <li key={f.name}>
                  <a href={`#${formKey}-${f.name}${f.type === "radio" ? "-0" : ""}`}>{state.errors[f.name]}</a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <p className="form__note">All fields are required unless marked optional.</p>

      {def.fields.map((f) => (
        <Field
          key={f.name}
          formKey={formKey}
          field={f}
          defaultValue={values[f.name] ?? ""}
          error={state.errors[f.name]}
          onValue={(v) => setLive((prev) => ({ ...prev, [f.name]: v }))}
          liveValue={live[f.name] ?? ""}
        />
      ))}

      {/* Spam traps: hidden from people and assistive tech. */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor={`${formKey}-website_confirm`}>Leave this empty</label>
        <input id={`${formKey}-website_confirm`} name="website_confirm" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="started_at" value={startedAt} />

      {beforeSubmit}

      <div>
        <button type="submit" className="btn btn--primary" aria-disabled={pending} disabled={pending}>
          {pending ? def.pendingLabel : def.submitLabel}
        </button>
        <p className="visually-hidden" role="status" aria-live="polite">
          {pending ? def.pendingLabel : ""}
        </p>
        {afterSubmit ? <div className="form__note" style={{ marginTop: "0.75rem" }}>{afterSubmit}</div> : null}
      </div>
    </form>
  );
}

type FieldProps = {
  formKey: FormKey;
  field: FieldDef;
  defaultValue: string;
  error?: string;
  liveValue: string;
  onValue: (v: string) => void;
};

function Field({ formKey, field: f, defaultValue, error, liveValue, onValue }: FieldProps) {
  const id = `${formKey}-${f.name}`;
  const helpId = f.help ? `${id}-help` : undefined;
  const errId = error ? `${id}-error` : undefined;
  const describedBy = [helpId, errId].filter(Boolean).join(" ") || undefined;
  const optional = !f.required ? <span className="field__optional"> (optional)</span> : null;
  const note = f.notes?.[liveValue];

  const noteEl = note ? (
    <p className="callout" role="status" style={{ margin: "0.5rem 0 0" }}>
      {note.text}{" "}
      {note.href ? <Link href={note.href}>{note.linkText ?? "Read more"}</Link> : null}
    </p>
  ) : (
    <span role="status" className="visually-hidden" />
  );

  if (f.type === "radio" && f.options) {
    return (
      <fieldset className="field" aria-describedby={describedBy}>
        <legend>
          {f.label}
          {optional}
        </legend>
        {f.help ? <p className="field__help" id={helpId}>{f.help}</p> : null}
        {error ? <p className="field__error" id={errId}>{error}</p> : null}
        {f.options.map((o, i) => (
          <div className="choice" key={o.value}>
            <input
              type="radio"
              id={`${id}-${i}`}
              name={f.name}
              value={o.value}
              defaultChecked={defaultValue === o.value}
              aria-invalid={error ? true : undefined}
              onChange={(e) => onValue(e.target.value)}
              required={f.required}
            />
            <label htmlFor={`${id}-${i}`}>{o.label}</label>
          </div>
        ))}
        {noteEl}
      </fieldset>
    );
  }

  if (f.type === "checkbox") {
    return (
      <div className="field">
        {error ? <p className="field__error" id={errId}>{error}</p> : null}
        <div className="choice">
          <input
            type="checkbox"
            id={id}
            name={f.name}
            value="yes"
            defaultChecked={defaultValue === "yes"}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            required={f.required}
          />
          <label htmlFor={id}>{f.label}</label>
        </div>
      </div>
    );
  }

  const common = {
    id,
    name: f.name,
    defaultValue,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    required: f.required,
    autoComplete: f.autoComplete,
  };

  return (
    <div className="field">
      <label htmlFor={id}>
        {f.label}
        {optional}
      </label>
      {f.help ? <p className="field__help" id={helpId}>{f.help}</p> : null}
      {error ? <p className="field__error" id={errId}>{error}</p> : null}
      {f.type === "select" ? (
        <select className="select" {...common} onChange={(e) => onValue(e.target.value)}>
          <option value="">Choose one</option>
          {f.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : f.type === "textarea" ? (
        <textarea className="textarea" {...common} maxLength={f.maxLength} rows={6} />
      ) : (
        <input
          className="input"
          type={f.type === "url" ? "text" : f.type}
          inputMode={f.type === "url" ? "url" : f.type === "email" ? "email" : undefined}
          spellCheck={f.type === "email" || f.type === "url" ? false : undefined}
          autoCapitalize={f.type === "email" || f.type === "url" ? "none" : undefined}
          maxLength={f.maxLength}
          {...common}
        />
      )}
      {f.notes ? noteEl : null}
    </div>
  );
}
