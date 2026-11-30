import { offers, reportOrderHref } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";

/** Short three column offer summary used on the home page. */
export function OfferSummary() {
  return (
    <div className="offers">
      <article className="offer" aria-labelledby="offer-free">
        <h3 id="offer-free">{offers.freeCheck.name}</h3>
        <p className="offer__price">{offers.freeCheck.price}</p>
        <p className="offer__price-note">No card, no call</p>
        <p>A quick look at your path to checkout, cookie Decline and subscription terms.</p>
        <div className="offer__foot">
          <ButtonLink href="/free-check">Get your free check</ButtonLink>
        </div>
      </article>
      <article className="offer offer--featured" aria-labelledby="offer-report">
        <h3 id="offer-report">{offers.report.name}</h3>
        <p className="offer__price">{offers.report.price}</p>
        <p className="offer__price-note">{offers.report.priceNote}</p>
        <p>
          Your full buying path tested by hand, every finding ranked with evidence, one retest within 30 days.
        </p>
        <div className="offer__foot">
          <ButtonLink href={reportOrderHref} variant="secondary">
            Order the Assurance Report
          </ButtonLink>
        </div>
      </article>
      <article className="offer" aria-labelledby="offer-managed">
        <h3 id="offer-managed">{offers.managed.name}</h3>
        <p className="offer__price">{offers.managed.price}</p>
        <p className="offer__price-note">{offers.managed.priceNote}</p>
        <p>
          For stores that have already received a demand letter or claim. Ongoing testing, evidence and retests
          alongside your lawyer and developer.
        </p>
        <div className="offer__foot">
          <ButtonLink href="/contact?topic=managed" variant="secondary">
            Ask about Managed Assurance
          </ButtonLink>
        </div>
      </article>
    </div>
  );
}
