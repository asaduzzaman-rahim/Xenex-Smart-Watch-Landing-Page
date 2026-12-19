import { smartwatch } from "../data/smartwatchData.js";

export default function FinalCTA() {
  return (
    <section className="final-cta relative isolate overflow-hidden px-5 py-24 text-center sm:px-[7%] sm:py-32">
      <div className="final-cta__glow absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto max-w-3xl">
        <p className="section-eyebrow">{smartwatch.finalCta.eyebrow}</p>
        <h2 className="section-title mt-4">{smartwatch.finalCta.title}</h2>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-white/70">
          {smartwatch.finalCta.description}
        </p>
        <a
          href="#top"
          className="mt-8 inline-flex rounded-full bg-[var(--acc)] px-7 py-3.5 font-bold text-[var(--acc-ink)] shadow-[0_0_40px_rgba(238,42,48,0.2)] transition hover:-translate-y-0.5 hover:brightness-110"
        >
          {smartwatch.finalCta.button}
        </a>
      </div>
    </section>
  );
}
