import { smartwatch, smartwatchMedia } from "../data/smartwatchData.js";

export default function ProductOverview() {
  return (
    <section
      id="overview"
      className="product-overview relative isolate scroll-mt-24 overflow-hidden px-5 py-24 sm:px-[7%] sm:py-32"
    >
      <div className="product-overview__glow absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="product-overview__copy">
          <p className="section-eyebrow">Product overview / Xen Lite Black</p>
          <h2 className="section-title mt-5 text-[clamp(2.8rem,6vw,5.8rem)]">
            {smartwatch.productName}, made for every day.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg">
            {smartwatch.overview}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {smartwatch.highlights.map((highlight) => (
              <div key={highlight.label} className="product-overview__spec">
                <span>{highlight.value}</span>
                <span>{highlight.label}</span>
              </div>
            ))}
          </div>
          <a
            href="#features"
            className="mt-8 inline-flex items-center gap-3 font-bold text-[var(--acc)] transition hover:gap-4"
          >
            Discover the features <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="product-overview__visual">
          <div className="product-overview__halo" aria-hidden="true" />
          <img
            src={smartwatchMedia.productPoster}
            alt={`${smartwatch.productName} smartwatch`}
            className="product-overview__watch"
            loading="lazy"
          />
          <span className="product-overview__caption">XEN LITE BLACK / EVERYDAY, ELEVATED</span>
        </div>
      </div>
    </section>
  );
}
