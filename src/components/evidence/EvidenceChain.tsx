/** Shows a 64 character fingerprint in groups of four so a person can read and compare it. */
export function Fingerprint({ value, className = "" }: { value: string; className?: string }) {
  const groups = value.match(/.{1,4}/g) ?? [];
  return <code className={`fingerprint ${className}`.trim()}>{groups.join(" ")}</code>;
}

/** Example values, illustrative only. */
export const sampleFingerprint = "9f2c71e0a41e3d59547cb116c28e9df71144c30203a234a608323145d8a46482";
export const changedFingerprint = "373d3bde2e9017f11fee3b55ddca486125769e7eacedd9fe633e5398f211f63b";

/**
 * The evidence chain as a real sequence: capture, fingerprint, independent timestamp, report.
 * An ordered list, so assistive tech announces it as steps in order.
 */
export function EvidenceChain() {
  return (
    <ol className="chain" aria-label="What happens to every file we capture, in order">
      <li className="chain__step">
        <h3>Captured</h3>
        <p>The recording is saved the moment the test ends.</p>
        <p className="chain__record">J1_keyboard.mov<br />14 Jan 2027, 10:14:11 ET</p>
      </li>
      <li className="chain__step">
        <h3>Fingerprinted</h3>
        <p>A SHA 256 fingerprint is calculated from every byte of the file.</p>
        <p className="chain__record">
          <Fingerprint value={sampleFingerprint} />
        </p>
      </li>
      <li className="chain__step">
        <h3>Independently timestamped</h3>
        <p>The list of fingerprints goes to an outside timestamp service, which signs it with the time.</p>
        <p className="chain__record">Timestamp receipt<br />14 Jan 2027, 10:16:40 ET</p>
      </li>
      <li className="chain__step">
        <h3>Listed in your report</h3>
        <p>Each file, its fingerprint and the receipt appear in the evidence index.</p>
        <p className="chain__record">Evidence index, item R01</p>
      </li>
    </ol>
  );
}

/** Side by side: the same recording before and after one pixel changes. */
export function OnePixel() {
  return (
    <figure className="onepixel">
      <div className="onepixel__row">
        <p className="onepixel__label">The recording as captured</p>
        <Fingerprint value={sampleFingerprint} />
      </div>
      <div className="onepixel__row onepixel__row--changed">
        <p className="onepixel__label">The same recording with one pixel changed</p>
        <Fingerprint value={changedFingerprint} />
      </div>
      <figcaption>
        Change anything in a file, even one pixel, and its fingerprint changes completely. Example values.
      </figcaption>
    </figure>
  );
}
