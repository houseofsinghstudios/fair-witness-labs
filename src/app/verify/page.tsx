import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { VerifyFile } from "@/components/verify/VerifyFile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Check that an evidence file hasn't changed",
  description:
    "Calculate a file's SHA 256 fingerprint in your browser and compare it with your Fair Witness Labs report. Your file never leaves your device.",
  path: "/verify",
});

export default function VerifyPage() {
  return (
    <>
      <PageHero
        title="Check that a file hasn't changed"
        subhead="Choose a screenshot or recording from your report. Your browser calculates its fingerprint so you can compare it with the evidence index. The file never leaves your device."
      />
      <section className="section" aria-label="Check a file">
        <div className="container split">
          <div>
            <h2 style={{ fontSize: "1.375rem" }}>What a match tells you</h2>
            <p>
              The file is exactly the one we listed in your report, byte for byte. If anyone had changed it after
              capture, including us, the fingerprint would be different.
            </p>
            <p>
              The fingerprint list in your report also carries a receipt from an independent timestamp service,
              which shows the list existed at the time on the receipt.
            </p>
            <p className="small">
              Nothing is uploaded. The check runs in your browser using its built in SHA 256 function.
            </p>
          </div>
          <VerifyFile />
        </div>
      </section>

      <Section id="without-us" title="Check without using our website" surface>
        <p>
          You don&apos;t have to trust this page. Any computer can calculate the same fingerprint with tools it
          already has. Open a terminal and run the command for your system, using your file&apos;s name.
        </p>
        <div className="table-wrap" tabIndex={0} role="region" aria-labelledby="commands-caption">
          <table>
            <caption id="commands-caption">Built in fingerprint commands</caption>
            <thead>
              <tr>
                <th scope="col">System</th>
                <th scope="col">Command</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Mac or Linux</th>
                <td><code>shasum -a 256 recording.mov</code></td>
              </tr>
              <tr>
                <th scope="row">Windows</th>
                <td><code>certutil -hashfile recording.mov SHA256</code></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: "1.5rem" }}>
          Questions about a file that doesn&apos;t match? <Link href="/contact">Contact us</Link> with your report
          reference.
        </p>
      </Section>
    </>
  );
}
