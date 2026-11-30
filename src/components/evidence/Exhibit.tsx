/**
 * Home hero object: a capture of a product page laid between forensic scale rulers,
 * with its evidence tag and the finding called out in red.
 * It is an illustration, so the drawing is hidden from screen readers and the
 * figcaption describes it in words.
 */
export function Exhibit() {
  return (
    <figure className="exhibit">
      <div className="exhibit__stage" aria-hidden="true">
        <span className="exhibit__scale exhibit__scale--left" />
        <span className="exhibit__scale exhibit__scale--bottom" />
        <div className="exhibit__shot">
          <div className="exhibit__img" />
          <div>
            <p className="exhibit__title">Merino crew sock</p>
            <p className="exhibit__price">USD 24.00</p>
            <div className="exhibit__sizes">
              <span>S</span>
              <span className="is-stuck">M</span>
              <span>L</span>
            </div>
            <div className="exhibit__add">Add to cart</div>
          </div>
        </div>
        <div className="exhibit__tag">
          <strong>Exhibit 3</strong>
          <span>Captured 14 Jan 2027, 10:14:09 ET</span>
          <span>Keyboard only, Chrome 131</span>
          <span>Fingerprint 9f2c 71e0 a41e</span>
          <span>Tester: M. Singh</span>
        </div>
        <p className="exhibit__call">Got stuck: size can&apos;t be chosen with a keyboard</p>
      </div>
      <figcaption>
        Example capture from a test. The size picker on a product page can&apos;t be reached with a keyboard,
        recorded with the date, time, browser, file fingerprint and tester.
      </figcaption>
    </figure>
  );
}
