"use client";

import { useRef, useState } from "react";

type Result =
  | { kind: "idle" }
  | { kind: "working" }
  | { kind: "computed"; hash: string }
  | { kind: "match"; hash: string }
  | { kind: "nomatch"; hash: string }
  | { kind: "error"; message: string };

const normalise = (s: string) => s.replace(/[^0-9a-f]/gi, "").toLowerCase();
const grouped = (h: string) => (h.match(/.{1,4}/g) ?? []).join(" ");

/**
 * Client component: calculates a file's SHA 256 fingerprint in the browser with the Web Crypto API.
 * The file is read locally and never sent anywhere.
 */
export function VerifyFile() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [expected, setExpected] = useState("");
  const [fileError, setFileError] = useState("");
  const [expectedError, setExpectedError] = useState("");
  const [result, setResult] = useState<Result>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const file = fileRef.current?.files?.[0];
    const want = normalise(expected);
    setFileError(file ? "" : "Choose the file you want to check.");
    const badExpected = want.length > 0 && want.length !== 64;
    setExpectedError(badExpected ? "A fingerprint has 64 letters and numbers. Copy it again from your report." : "");
    if (!file) {
      fileRef.current?.focus();
      return;
    }
    if (badExpected) return;

    setResult({ kind: "working" });
    try {
      const buf = await file.arrayBuffer();
      const digest = await crypto.subtle.digest("SHA-256", buf);
      const hash = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
      if (!want) setResult({ kind: "computed", hash });
      else setResult({ kind: want === hash ? "match" : "nomatch", hash });
    } catch {
      setResult({
        kind: "error",
        message: "This browser couldn't read the file. Large videos may need the computer method below.",
      });
    }
  }

  return (
    <div className="form-sheet">
      <form className="form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="verify-file">File to check</label>
          <p className="field__help" id="verify-file-help">A screenshot or recording from your report.</p>
          {fileError ? <p className="field__error" id="verify-file-error">{fileError}</p> : null}
          <input
            ref={fileRef}
            id="verify-file"
            type="file"
            className="input input--file"
            aria-describedby={["verify-file-help", fileError && "verify-file-error"].filter(Boolean).join(" ")}
            aria-invalid={fileError ? true : undefined}
            onChange={() => setResult({ kind: "idle" })}
          />
        </div>
        <div className="field">
          <label htmlFor="verify-expected">
            Fingerprint from your report<span className="field__optional"> (optional)</span>
          </label>
          <p className="field__help" id="verify-expected-help">
            Paste it to compare automatically. Spaces don&apos;t matter.
          </p>
          {expectedError ? <p className="field__error" id="verify-expected-error">{expectedError}</p> : null}
          <textarea
            id="verify-expected"
            className="textarea textarea--short"
            rows={2}
            spellCheck={false}
            autoCapitalize="none"
            value={expected}
            onChange={(e) => setExpected(e.target.value)}
            aria-describedby={["verify-expected-help", expectedError && "verify-expected-error"].filter(Boolean).join(" ")}
            aria-invalid={expectedError ? true : undefined}
          />
        </div>
        <div>
          <button type="submit" className="btn btn--primary" disabled={result.kind === "working"}>
            {result.kind === "working" ? "Checking file" : "Check file"}
          </button>
        </div>
      </form>

      <div className="verify-result" role="status" aria-live="polite">
        {result.kind === "match" ? (
          <div className="success">
            <h2>Match. This file hasn&apos;t changed.</h2>
            <p>Its fingerprint is the same as the one in your report.</p>
            <code className="fingerprint">{grouped(result.hash)}</code>
          </div>
        ) : null}
        {result.kind === "nomatch" ? (
          <div className="error-summary">
            <h2>No match. This isn&apos;t the same file.</h2>
            <p>
              Either the file was changed, or it&apos;s a different file or copy (some apps re-save files when you
              download them). Check you have the original from your report, then contact us if it still doesn&apos;t
              match.
            </p>
            <code className="fingerprint">{grouped(result.hash)}</code>
          </div>
        ) : null}
        {result.kind === "computed" ? (
          <div className="callout">
            <h2>This file&apos;s fingerprint</h2>
            <p>Compare it with the evidence index in your report.</p>
            <code className="fingerprint">{grouped(result.hash)}</code>
          </div>
        ) : null}
        {result.kind === "error" ? (
          <div className="error-summary">
            <h2>We couldn&apos;t check this file</h2>
            <p>{result.message}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
