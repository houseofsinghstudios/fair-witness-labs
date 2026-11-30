export type TranscriptLine = {
  time: string;
  who: string;
  what: string;
  /** Nothing visible happened: shown quieter. */
  quiet?: boolean;
  /** The finding: highlighted. */
  stuck?: boolean;
};

type Props = {
  title: string;
  meta: string;
  lines: TranscriptLine[];
  recordedBy: string;
  fingerprint: string;
};

/**
 * A screen reader session written down second by second. Real text, not a picture,
 * so it reads naturally to assistive tech as a captioned list.
 */
export function Transcript({ title, meta, lines, recordedBy, fingerprint }: Props) {
  return (
    <figure className="transcript">
      <figcaption className="transcript__head">
        <strong>{title}</strong>
        <span>{meta}</span>
      </figcaption>
      <ol>
        {lines.map((l) => (
          <li key={`${l.time}-${l.who}`} className={l.stuck ? "is-stuck" : undefined}>
            <span className="transcript__time">{l.time}</span>
            <span className="transcript__who">{l.who}</span>
            <span className={`transcript__what${l.quiet ? " transcript__quiet" : ""}`}>{l.what}</span>
          </li>
        ))}
      </ol>
      <div className="transcript__foot">
        <span>Recorded by {recordedBy}</span>
        <span>Record fingerprint {fingerprint}</span>
      </div>
    </figure>
  );
}

/** The example session used on the site. Illustrative, not a real store. */
export const exampleSession: Props = {
  title: "Example session record, product page to cart",
  meta: "14 Jan 2027, Safari and VoiceOver",
  recordedBy: "M. Singh",
  fingerprint: "9f2c 71e0 a41e",
  lines: [
    { time: "10:13:51", who: "Tester", what: "Opens Merino crew sock" },
    { time: "10:13:52", who: "VoiceOver", what: "“Merino crew sock, heading level 1.”" },
    { time: "10:13:58", who: "Tester", what: "Presses Tab" },
    { time: "10:13:59", who: "VoiceOver", what: "“Size, S, button.”" },
    { time: "10:14:02", who: "Tester", what: "Presses Tab" },
    { time: "10:14:03", who: "VoiceOver", what: "“Size, M, dimmed, button.”" },
    { time: "10:14:05", who: "Tester", what: "Presses Space" },
    { time: "10:14:06", who: "Store", what: "Nothing happens", quiet: true },
    { time: "10:14:08", who: "Tester", what: "Presses Enter" },
    { time: "10:14:09", who: "Store", what: "Nothing happens", quiet: true },
    {
      time: "10:14:11",
      who: "Result",
      what: "Got stuck. Size can’t be chosen, so the sock can’t be added to the cart.",
      stuck: true,
    },
  ],
};
