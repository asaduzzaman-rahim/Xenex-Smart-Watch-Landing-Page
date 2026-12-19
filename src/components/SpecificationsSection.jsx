import { smartwatch, smartwatchMedia, specifications } from "../data/smartwatchData.js";

export default function SpecificationsSection() {
  return (
    <section
      id="specifications"
      className="specifications-section section-shell scroll-mt-24 overflow-hidden px-5 py-20 sm:px-[7%] sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="relative z-10">
          <p className="section-eyebrow">Built around your day</p>
          <h2 className="section-title mt-3">The details, clearly laid out.</h2>
          <dl className="specification-list mt-8">
            {specifications.map(([label, value]) => (
              <div key={label} className="specification-row">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="specifications-section__visual">
          <div className="specifications-section__glow" aria-hidden="true" />
          <img
            src={smartwatchMedia.productPoster}
            alt={`${smartwatch.productName} product view`}
            loading="lazy"
          />
          <span className="specifications-section__label">XEN / ENGINEERED FOR EVERY DAY</span>
        </div>
      </div>
    </section>
  );
}
