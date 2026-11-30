/**
 * Hero illustration: a timestamped test capture with the tester's focus ring on Add to cart.
 * It is an illustration, so the inner content is hidden from screen readers and the
 * figcaption describes it in words.
 */
export function EvidenceFrame() {
  return (
    <figure className="evidence">
      <div aria-hidden="true">
        <div className="evidence__bar">
          <span className="evidence__rec">
            <span className="evidence__dot" />
            REC 00:02:41
          </span>
          <span>Tested 14 Jan 2027, 10:14 ET</span>
        </div>
        <div className="evidence__body">
          <div className="evidence__product">
            <div className="evidence__img" />
            <div>
              <p className="evidence__title">Merino crew sock</p>
              <p className="evidence__price">USD 24.00</p>
              <div className="evidence__sizes">
                <span className="evidence__size">S</span>
                <span className="evidence__size">M</span>
                <span className="evidence__size">L</span>
              </div>
            </div>
          </div>
          <span className="evidence__cta">Add to cart</span>
          <p className="evidence__log">
            <span>10:14:07 · keyboard · Tab ×6</span>
            Focus reached Add to cart
            <span>10:14:09 · Enter</span>
            Got through: item added
          </p>
        </div>
      </div>
      <figcaption>
        Illustration of a test capture: keyboard focus on an Add to cart button, with the date, time and
        each step logged.
      </figcaption>
    </figure>
  );
}
