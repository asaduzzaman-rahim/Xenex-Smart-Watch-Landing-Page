import { smartwatchMedia } from "../data/smartwatchData.js";

export default function CenteredVideoShowcase({ section }) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="details-showcase relative isolate overflow-hidden px-5 py-24 sm:px-[7%] sm:py-32"
    >
      <div className="details-showcase__glow absolute inset-0 -z-10" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <div className="details-showcase__copy">
          <p className="section-eyebrow">{section.eyebrow}</p>
          <h2 id={`${section.id}-title`} className="section-title mt-5 text-[clamp(2.8rem,5.5vw,5.5rem)]">
            {section.title}
          </h2>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/65 sm:text-lg">
            {section.description}
          </p>
          <div className="details-showcase__caption mt-8">
            <span className="details-showcase__caption-mark" aria-hidden="true" />
            <span>PRODUCT FILM / XEN LITE BLACK</span>
          </div>
          <span className="mt-12 block text-xs font-semibold tracking-[0.2em] text-white/35">
            02 <span className="px-2 text-[var(--acc)]">/</span> DESIGN DETAILS
          </span>
        </div>

        <div className="details-showcase__visual">
          <span className="details-showcase__number" aria-hidden="true">02</span>
          <div className="details-showcase__frame">
            <div className="details-showcase__frame-label">
              <span>XENEX <span className="text-[var(--acc)]">/</span> XEN LITE BLACK</span>
              <span>DETAIL STUDY&nbsp; 02</span>
            </div>
            <div className="details-showcase__screen aspect-video overflow-hidden rounded-xl sm:rounded-2xl">
              <video
                className="h-full w-full object-contain"
                src={section.src}
                poster={smartwatchMedia.productPoster}
                controls
                preload="metadata"
                playsInline
                aria-label={section.alt}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
